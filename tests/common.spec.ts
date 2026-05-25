import { expect, test } from '@playwright/test';
import { MainPage } from './pages/MainPage.js';

test.describe('Проверка хедера на главной странице', () => {
  const url = 'https://freelance.quality-academy.ru/';
  let mainPage: MainPage;

  test.beforeEach(async ({ page }) => {
    await page.goto(url);
    mainPage = new MainPage(page);
  });

  test('Проверка элементов хедера на главной странице', async ({ page }) => {
    await expect(mainPage.header.logo).toBeVisible();
    await expect(mainPage.header.currency).toBeVisible();
    await expect(mainPage.header.language).toBeVisible();
    await expect(mainPage.header.dropDownListCurrencyRub).toBeVisible();
    await expect(mainPage.header.dropDownListLanguageEn).toBeVisible();
    await expect(mainPage.header.dropDownListLanguageRu).toBeVisible();
    await expect(mainPage.header.btnLogin).toBeVisible();
    await expect(mainPage.header.btnContacts).toBeVisible();
    await expect(mainPage.header.btnMore).toBeVisible();
    await expect(mainPage.header.btnMain).toBeVisible();
    await expect(mainPage.header.btnServices).toBeVisible();
    await expect(mainPage.header.btnVacancy).toBeVisible();
    await expect(mainPage.header.btnFreelancers).toBeVisible();
  });

  test('Переход на страницу Услуги', async ({ page }) => {
    await mainPage.header.btnServices.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/services');
  });

  test('Переход на страницу Вакансии', async ({ page }) => {
    await mainPage.header.btnVacancy.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/job-posts');
  });

  test('Переход на страницу Фрилансеры', async ({ page }) => {
    await mainPage.header.btnFreelancers.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/freelancers');
  });

  test('Выпадающий список у кнопки Еще', async ({ page }) => {
    await mainPage.header.btnMore.click();
    await expect(mainPage.header.dropDownAboutUs).toBeVisible();
    await expect(mainPage.header.dropDownBlog).toBeVisible();
    await expect(mainPage.header.dropDownPrivacyPolicy).toBeVisible();
    await expect(mainPage.header.dropDownTermsOfUse).toBeVisible();
    await expect(mainPage.header.dropDownFAQ).toBeVisible();
  });

  test('Проверка текста "Подписаться на нашу рассылку" в Footer', async ({ page }) => {
    await expect(mainPage.footer.subscribeToNewsletter).toBeVisible();
    await expect(mainPage.footer.paragraph).toBeVisible();
    await expect(mainPage.footer.subtitle).toBeVisible();
  });

  test('Подписаться на рассылку', async ({ page }) => {
    const email = 'qqwerty@mail.ru';
    await mainPage.footer.fillInputEmail(email);
    await expect(mainPage.footer.submitSubsribeText).toBeVisible();
  });
});
