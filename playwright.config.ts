// @ts-check
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  //Определяет каталог, где расположены ваши тесты.
  testDir: './tests',
  //Глобальное время выполнения теста.
  //Нужно, чтобы избежать бесконечных ожиданий, но при этом учитывать медленные операции.
  timeout: 10000,
  /* Run tests in files in parallel */
  fullyParallel: true,
  //Настроим timeout для expect, чтобы тесты не падали слишком рано, если элемент загружается немного дольше.
  expect: { timeout: 5000 },
  /*  Если тесты запускаются в CI (то есть переменная CI установлена), то forbidOnly становится true.
  Это предотвращает случайный запуск тестов с использованием метода .only,
  который обычно используется для локальной отладки и должен быть отключён в CI.. */
  forbidOnly: !!process.env.CI,
  /* Если тесты выполняются в CI, то в случае сбоя тест будет повторяться до 2 раз,
  чтобы уменьшить вероятность случайных ошибок.
  Если тесты запускаются локально, повторный запуск не производится (0 попыток). */
  retries: process.env.CI ? 2 : 0,
  /* В среде CI устанавливается один worker, чтобы тесты выполнялись последовательно.
  Это часто делается для уменьшения нагрузки на CI-среду и избежания проблем с параллельным выполнением.
  Если тесты выполняются не в CI, свойство workers не задаётся,
  что позволяет Playwright автоматически определять оптимальное количество воркеров для параллельного запуска тестов. */
  ...(process.env.CI ? { workers: 1 } : {}),
  /* Reporter to use. See https://playwright.dev/docs/test-reporters
   * Определяет формат отчётов */
  reporter: 'list',
  /* Содержит настройки, применяемые ко всем тестам https://playwright.dev/docs/api/class-testoptions. */
  use: {
    //настраиваем дата атрибут
    testIdAttribute: 'data-testid',
    //Делаем скрин или трейс при падении тестов
    trace: 'retain-on-failure',
    // Режим запуска браузера без графического интерфейса; для CI обычно true, для локальной отладки – false.
    headless: false,
    /* Base URL to use in actions like `await page.goto('/')`.
    baseURL: 'http://127.0.0.1:3000
    viewport: Размеры окна браузера (например, { width: 1280, height: 720 }).
    screenshot, video: Опции для автоматической записи скриншотов/видео в случае сбоев, что полезно для отладки.',*/
  } /* Позволяет определять несколько «проектов» для параллельного запуска тестов, например, для разных браузеров */,
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1920, height: 1080 },
      },
    } /* Test against mobile viewports. */,
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ] /* Автоматически запускает локальный сервер перед запуском тестов. У
  Удобно, если приложение требует поднятия сервера, чтобы тесты могли обращаться к API или веб-страницам */,
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
