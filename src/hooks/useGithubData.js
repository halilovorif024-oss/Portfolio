import { useCallback, useEffect, useRef, useState } from 'react';
import localforage from 'localforage';
import { fallbackRepos, GITHUB_API } from '../data/portfolio';

const CACHE_KEY = 'abbos-github-cache-v1';

function normalizeRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    htmlUrl: repo.html_url,
    homepage: repo.homepage,
    hasPages: repo.has_pages,
    language: repo.language,
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
    updatedAt: repo.updated_at,
    topics: repo.topics ?? [],
  };
}

function validRepos(repos) {
  return Array.isArray(repos) && repos.every(repo =>
    repo?.id != null && typeof repo.name === 'string' &&
    typeof repo.htmlUrl === 'string' && Array.isArray(repo.topics)
  );
}

async function fetchRepos(signal) {
  let url = `${GITHUB_API}/repos?per_page=100&sort=updated`;
  const repos = [];
  while (url) {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    });
    if (!response.ok) throw new Error(`GitHub ответил с кодом ${response.status}`);

    const page = (await response.json()).map(normalizeRepo);
    if (!validRepos(page)) throw new Error('Некорректные данные GitHub');
    repos.push(...page);
    url = response.headers.get('Link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
  }
  return repos;
}

export function useGithubData() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState(null);
  const [error, setError] = useState('');
  const controllerRef = useRef(null);

  const load = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    const cached = await localforage.getItem(CACHE_KEY).catch(() => null);
    if (controller.signal.aborted) return;
    const hasCache = validRepos(cached?.repos);
    if (hasCache) {
      setRepos(cached.repos);
      setSource('cache');
    }

    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const nextRepos = await fetchRepos(controller.signal);
      if (controller.signal.aborted) return;

      setRepos(nextRepos);
      setSource('github');
      setError('');
      localforage.setItem(CACHE_KEY, { repos: nextRepos }).catch(() => {});
    } catch (requestError) {
      if (controllerRef.current !== controller) return;
      setError(requestError.message || 'Не удалось получить данные GitHub');
      if (!hasCache) {
        setRepos(fallbackRepos);
        setSource('seed');
      }
    } finally {
      clearTimeout(timeout);
      if (controllerRef.current === controller) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) load();
    });
    return () => {
      active = false;
      controllerRef.current?.abort();
      controllerRef.current = null;
    };
  }, [load]);

  function refresh() {
    setLoading(true);
    return load();
  }

  return { repos, loading, source, error, refresh };
}
