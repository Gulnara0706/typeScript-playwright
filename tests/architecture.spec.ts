import { expect, test } from '@playwright/test';
import { ArchitecturePage } from './pages/ArchitecturePage.js';

test.describe('Тесты для страницы Архитектура', () => {
  const url = 'https://freelance.quality-academy.ru/services?category=architecture';

  test('Проверка основных элементов на странце', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await expect(architecturePage.linkToMainPage).toBeVisible();
    await expect(architecturePage.inputSearch).toBeVisible();
    await expect(architecturePage.categories).toHaveText('Архитектура (5)');
    await expect(architecturePage.subcategories).toBeVisible();
    await expect(architecturePage.sortDropdown).toBeVisible();
    await expect(architecturePage.sortText).toBeVisible();
    await expect(architecturePage.sortByRating).toBeVisible();
  });

  test('Проверка первой карточки', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await expect(architecturePage.imgFirstCard).toBeVisible();
    await expect(architecturePage.cardImageBtnFavorite).toBeVisible();
    await expect(architecturePage.priceFirstCard).toHaveText('15,000.00 ₽');
    await expect(architecturePage.textInServiceCardFirst).toHaveText(
      'Озеленение и благоустройство придомовой территории',
    );
    await expect(architecturePage.cardFirstPhotoAuth).toBeVisible();
    await expect(architecturePage.cardFirstNameAuth).toHaveText('Лилия Крюкова');
    await expect(architecturePage.verifiedBadgeFirstCard).toBeVisible();
  });

  test('Проверка количества карточек на странице', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await expect(architecturePage.serviceCard).toHaveCount(5);
  });

  test('Переход на страницу услуги при клике на название услуги', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await architecturePage.textInServiceCardFirst.click();
    await expect(page.url()).toBe(
      'https://freelance.quality-academy.ru/service/ozelenenie-i-blagoustrojstvo-territorii',
    );
  });

  test('Переход в профиль автора при клике на его имя в карточке', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await architecturePage.cardFirstNameAuth.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/freelancer/lkryukova');
  });

  test('Проверка списка подкатегорийи его длины', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await architecturePage.subcategories.click();
    await expect(architecturePage.dropDownSubCategories).toBeVisible();
    await expect(architecturePage.dropDownLandscapeArchitecture).toBeVisible();
    await expect(architecturePage.dropDownInteriorDesign).toBeVisible();
    await expect(architecturePage.dropDownCommercialDesign).toBeVisible();
    await expect(architecturePage.listOfSubCategories).toHaveCount(4);
  });

  test('Сортировка по "Рекомендуемые"', async ({ page }) => {
    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await expect(architecturePage.textInServiceCardFirst).toHaveText(
      'Озеленение и благоустройство придомовой территории',
    );
    await expect(architecturePage.cardFirstNameAuth).toHaveText('Лилия Крюкова');
    await architecturePage.sortByRating.click();
    await architecturePage.sortByRecommended.click();
    await expect(architecturePage.textInServiceCardFirst).toHaveText(
      'Архитектурный дизайн коммерческих помещений и зданий',
    );
    await expect(architecturePage.cardFirstNameAuth).toHaveText('Наталья Егорова');
  });

  test.only('Поиск', async ({ page }) => {
    const text = 'Озеленение';

    await page.goto(url);
    const architecturePage = new ArchitecturePage(page);
    await architecturePage.mainTitle.waitFor();
    await architecturePage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await expect(architecturePage.serviceCard).toHaveCount(1);
    await expect(architecturePage.priceFirstCard).toHaveText('15,000.00 ₽');
    await expect(architecturePage.textInServiceCardFirst).toHaveText(
      'Озеленение и благоустройство придомовой территории',
    );
    await expect(architecturePage.cardFirstPhotoAuth).toBeVisible();
    await expect(architecturePage.cardFirstNameAuth).toHaveText('Лилия Крюкова');
  });
});
