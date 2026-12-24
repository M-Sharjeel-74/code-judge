import js from '@eslint/js';

const names = (list) => Object.fromEntries(list.split(' ').map((n) => [n, 'readonly']));
const common = 'fetch Response URL AbortController AbortSignal setTimeout clearTimeout setInterval clearInterval console performance';

export default [
  { ignores: ['**/dist/**', '**/coverage/**'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx,mjs}'],
    languageOptions: {
      globals: names(`${common} process`),
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  { files: ['apps/web/src/**'], languageOptions: { globals: { ...names('document window'), process: 'off' } } },
];
