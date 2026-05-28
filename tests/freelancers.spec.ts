import { expect, test } from '@playwright/test';
import { FreelancersPage } from './pages/FreelancersPage.js';

test.describe('Проверка фильтров на странце', () => {
  const url = 'https://freelance.quality-academy.ru/freelancers';
  let freelancersPage: FreelancersPage;

  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    freelancersPage = new FreelancersPage(page);
  });

  test('Проверка поиска', async ({ page }) => {
    const value = 'Виктория ';
    await freelancersPage.inputSearch.fill(value);
    await page.keyboard.press('Enter');
    await expect(freelancersPage.cardSeller).toHaveCount(1);
    await expect(freelancersPage.nameCardSellerAfterSearch).toBeVisible();
  });

  test('Фильтр по категории Маркетинг', async ({ page }) => {
    await freelancersPage.allCategories.click();
    await freelancersPage.categoriesMarketing.click();
    await expect(freelancersPage.cardSeller).toHaveCount(5);
    await expect(freelancersPage.seoInCardSeller).toBeVisible();
    await expect(freelancersPage.copyWriterInCardSeller).toBeVisible();
    await expect(freelancersPage.contentMarketologInCardSeller).toBeVisible();
  });

  test('Сортировка От А до Я (ВОЗР)', async ({ page }) => {
    await expect(freelancersPage.nameCardSellerAfterSearch).toBeVisible();
    await expect(freelancersPage.firstCardNameSeller).toHaveText('Виктория Романова');
    await expect(freelancersPage.lastCardNameSeller).toHaveText('Татьяна Орлова');
    await freelancersPage.defoltSort.click();
    await freelancersPage.btnAToZSort.click();

    await expect(freelancersPage.firstCardNameSeller).toHaveText('Александр Гончаров');
    await expect(freelancersPage.lastCardNameSeller).toHaveText('Вероника Соколова');
  });

  test('Сортировка цены От низкой к высокой', async ({ page }) => {
    await expect(freelancersPage.nameCardSellerAfterSearch).toBeVisible();
    await expect(freelancersPage.firstCardNameSeller).toHaveText('Виктория Романова');
    await expect(freelancersPage.lastCardNameSeller).toHaveText('Татьяна Орлова');
    await freelancersPage.defoltSortByPrice.click();
    await freelancersPage.lowToHeightPrice.click();

    await expect(freelancersPage.firstCardNameSeller).toHaveText('Лилия Крюкова');
    await expect(freelancersPage.lastCardNameSeller).toHaveText('Никита Федоров');
  });
});
