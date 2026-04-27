import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import jest from 'eslint-plugin-jest';// Базовый конфиг ESLint для JS + TS + Jest + Playwright
export default [
  // 1. Игнорируем артефакты и зависимости
  {
    ignores: ['**/node_modules/**', '**/dist/**', '**/build/**', '**/coverage/**'],
  },  // 2. Общие настройки для всех JS/TS‑файлов
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
  },  // 3. Рекомендованные правила для обычного JS
  js.configs.recommended,  // 4. Рекомендованные правила для TypeScript (без обязательного type‑checking)
  ...tseslint.configs.recommended,  // 5. Jest‑тесты
  {
    files: ['**/*.test.{js,ts,mjs,mts}', '**/__tests__/**/*.{js,ts}'],
    plugins: {
      jest,
    },
    extends: ['plugin:jest/recommended'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },  // 6. Playwright‑тесты
  {
    files: ['tests/**/*.{spec,test}.{js,ts,mjs,mts}', 'tests/**/*.pw.{js,ts,mjs,mts}'],
    plugins: {
      playwright,
    },
    extends: ['plugin:playwright/recommended'],
  },
];