import globals from 'globals';

export default [
  {
    // Игнорируем артефакты сборки и сторонние зависимости
    ignores: ['node_modules/', 'dist/', 'build/', 'coverage/'],
  },

  {
    // Применяем правила ко всем JavaScript-файлам в проекте
    files: ['**/*.js'],

    languageOptions: {
      // Версия синтаксиса ECMAScript, которую должен понимать парсер
      ecmaVersion: 2023,

      // Проект в режиме ESM
      sourceType: 'module',

      // Разрешаем глобальные идентификаторы Node.js (например, __dirname, require, module)
      globals: { ...globals.node },
    },

    rules: {
      // Предупреждать об неиспользуемых переменных; имена, начинающиеся с '_' — разрешены
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],

      // Запрещать использование не объявленных переменных
      'no-undef': 'error',

      // Требовать точку с запятой в конце инструкций
      semi: ['error', 'always'],

      // Требовать одинарные кавычки для строк
      quotes: ['error', 'single'],
    },
  },
  {
    // Дополнительная среда для тестов: разрешаем jest-глобалы (describe, test, expect и т.д.)
    files: ['**/*.test.js', '**/*.test.mjs', '**/__tests__/**/*.js'],

    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.jest },
    },
  },
];
