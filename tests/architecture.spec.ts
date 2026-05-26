import { expect, test } from '@playwright/test';
import { ArchitecturePage } from './pages/ArchitecturePage.js';
import { MainPage } from './pages/MainPage.js';

test.describe('Тесты для страницы Архитектура', () => {
  const url = 'https://freelance.quality-academy.ru/services?category=architecture';
  let architecturePage: ArchitecturePage;
  let mainPage: MainPage;

  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    architecturePage = new ArchitecturePage(page);
    mainPage = new MainPage(page);
  });

  test.only('Проверка основных элементов на странце', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await expect(mainPage.linkToMainPage).toBeVisible();
    await expect(mainPage.inputSearch).toBeVisible();
    await expect(mainPage.categories).toHaveText('Архитектура (5)');
    await expect(mainPage.subcategories).toBeVisible();
    await expect(mainPage.sortDropdown).toBeVisible();
    await expect(mainPage.sortText).toBeVisible();
    await expect(mainPage.sortByRating).toBeVisible();
  });

  test('Проверка первой карточки', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await expect(mainPage.imgFirstCard).toBeVisible();
    await expect(mainPage.cardImageBtnFavorite).toBeVisible();
    await expect(mainPage.priceFirstCard).toHaveText('15,000.00 ₽');
    await expect(mainPage.textInServiceCardFirst).toHaveText(
      'Озеленение и благоустройство придомовой территории',
    );

    await expect(mainPage.cardFirstPhotoAuth).toBeVisible();
    await expect(mainPage.cardFirstNameAuth).toHaveText('Лилия Крюкова');
    await expect(mainPage.verifiedBadgeFirstCard).toBeVisible();
  });

  test('Проверка количества карточек на странице', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await expect(mainPage.serviceCard).toHaveCount(5);
  });

  test('Переход на страницу услуги при клике на название услуги', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await mainPage.textInServiceCardFirst.click();
    await expect(page.url()).toBe(
      'https://freelance.quality-academy.ru/service/ozelenenie-i-blagoustrojstvo-territorii',
    );
  });

  test('Переход в профиль автора при клике на его имя в карточке', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await mainPage.cardFirstNameAuth.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/freelancer/lkryukova');
  });

  test('Проверка списка подкатегорийи его длины', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await mainPage.subcategories.click();
    await expect(architecturePage.dropDownSubCategories).toBeVisible();
    await expect(architecturePage.dropDownLandscapeArchitecture).toBeVisible();
    await expect(architecturePage.dropDownInteriorDesign).toBeVisible();
    await expect(architecturePage.dropDownCommercialDesign).toBeVisible();
    await expect(mainPage.listOfSubCategories).toHaveCount(4);
  });

  test('Сортировка по "Рекомендуемые"', async ({ page }) => {
    await mainPage.mainTitle.waitFor();
    await expect(mainPage.textInServiceCardFirst).toHaveText(
      'Озеленение и благоустройство придомовой территории',
    );
    await expect(mainPage.cardFirstNameAuth).toHaveText('Лилия Крюкова');
    await mainPage.sortByRating.click();
    await mainPage.sortByRecommended.click();
    await expect(mainPage.textInServiceCardFirst).toHaveText(
      'Архитектурный дизайн коммерческих помещений и зданий',
    );
    await expect(mainPage.cardFirstNameAuth).toHaveText('Наталья Егорова');
  });

  test('Поиск', async ({ page }) => {
    const text = 'Озеленение';
    await mainPage.mainTitle.waitFor();
    await mainPage.fillSearchInput(text);
    await page.keyboard.press('Enter');
    await expect(mainPage.serviceCard).toHaveCount(1);
    await expect(mainPage.priceFirstCard).toHaveText('15,000.00 ₽');
    await expect(mainPage.textInServiceCardFirst).toHaveText(
      'Озеленение и благоустройство придомовой территории',
    );
    await expect(mainPage.cardFirstPhotoAuth).toBeVisible();
    await expect(mainPage.cardFirstNameAuth).toHaveText('Лилия Крюкова');
  });
});
