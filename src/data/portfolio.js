// Личные данные. При желании замените ссылки и текст на свои.
export const profile = {
  name: 'Аббос',
  role: 'Frontend-разработчик',
  github: 'https://github.com/halilovorif024-oss',
  telegram: 'https://t.me/abbos_01bs',
};

export const GITHUB_USERNAME = 'halilovorif024-oss';
export const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}`;

// Резервные данные: показываются, если GitHub API недоступен (например, без сети).
export const fallbackRepos = [
  {
    id: 1476827442,
    name: 'Hamster-Combat',
    description: null,
    htmlUrl: 'https://github.com/halilovorif024-oss/Hamster-Combat',
    homepage: null,
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-29T16:33:49Z',
    topics: [],
  },
  {
    id: 1451024891,
    name: 'shopReact',
    description: 'my shop wroking on React',
    htmlUrl: 'https://github.com/halilovorif024-oss/shopReact',
    homepage: null,
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-12-20T08:12:14Z',
    topics: [],
  },
];

export const skillGroups = [
  {
    title: 'Основное',
    items: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Инструменты',
    items: ['Vite', 'Tailwind CSS', 'Git', 'GitHub API'],
  },
  {
    title: 'Подход',
    items: ['Адаптивность', 'Доступность', 'Чистый код'],
  },
];
