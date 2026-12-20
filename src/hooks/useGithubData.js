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
    language: repo.language,
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
    updatedAt: repo.updated_at,
    topics: repo.topics ?? [],
  };
}

export function useGithubData() {
  const [repos, setRepos] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState(null);
  const [error, setError] = useState('');
  const controllerRef = useRef(null);
  const mountedRef = useRef(true);

  const load = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    let hasCache = false;
    try {
      const cached = await localforage.getItem(CACHE_KEY);
      if (cached?.repos?.length) {
        setRepos(cached.repos);
        setUser(cached.user ?? null);
        setSource('cache');
        setLoading(false);
        hasCache = true;
      }
    } catch {
      // Приватный режим браузера может запретить локальное хранилище — не мешаем загрузке.
    }

    try {
      const userResponse = await fetch(GITHUB_API, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      });
      if (!userResponse.ok) throw new Error(`GitHub ответил с кодом ${userResponse.status}`);

      const reposResponse = await fetch(`${GITHUB_API}/repos?per_page=100&sort=updated`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      });
      if (!reposResponse.ok) throw new Error(`GitHub ответил с кодом ${reposResponse.status}`);

      const [githubUser, githubRepos] = await Promise.all([
        userResponse.json(),
        reposResponse.json(),
      ]);

      if (controller.signal.aborted) return;

      const nextRepos = githubRepos.map(normalizeRepo);
      setRepos(nextRepos);
      setUser(githubUser);
      setSource('github');
      setError('');
      setLoading(false);

      localforage.setItem(CACHE_KEY, { repos: nextRepos, user: githubUser }).catch(() => {});
    } catch (requestError) {
      if (controller.signal.aborted) return;

      setError(requestError.message || 'Не удалось получить данные GitHub');
      if (!hasCache) {
        setRepos(fallbackRepos);
        setSource('seed');
      }
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    // Микротаска убирает синхронное обновление состояния внутри effect.
    Promise.resolve().then(() => {
      if (mountedRef.current) load();
    });
    return () => {
      mountedRef.current = false;
      controllerRef.current?.abort();
    };
  }, [load]);

  return { repos, user, loading, source, error, refresh: load };
}
