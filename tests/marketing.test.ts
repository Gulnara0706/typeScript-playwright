import { test } from '@playwright/test';
import { MarketingPage } from './pages/MarketingPage.js';

test.describe('Проверка поиска услуг', () => {
  const url = 'https://freelance.quality-academy.ru/services';
  /*test('Проверка поиска "Проектирование офисов и коворкингов"', async ({ page }) => {
    const text = 'Проектирование офисов и коворкингов';
    await page.goto(url);

    const marketingPage = new MarketingPage(page);

    await marketingPage.mainTitle.waitFor();
    await expect(marketingPage.ourServices).toBeVisible();
    await marketingPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await marketingPage.serviceCardCheckText(text);
    await expect(page).toHaveURL(url);
  });
*/
  test('Проверка списка категорий', async ({ page }) => {
    const categories = [
      'Все категории',
      'Маркетинг',
      'Архитектура',
      'Дизайн',
      'Нейросети',
      'Бизнес',
      'Разработка и IT',
      'Фотография',
      'Креативный дизайн',
      'Программирование',
      'Анимации',
      'Графический дизайн',
    ];
    page.goto(url);
    const marketingPage = new MarketingPage(page);
    await marketingPage.mainTitle.waitFor();
    await marketingPage.categories.click();
    //await marketingPage.checkAllCategories(categories);
  });
});
