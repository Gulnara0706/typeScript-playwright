import { expect, test } from '@playwright/test';
import { Footer } from './pages/components/Footer.js';
import { Header } from './pages/components/Header.js';

test.describe('Проверка хедера на главной странице', () => {
  const url = 'https://freelance.quality-academy.ru/';

  test('Проверка элементов хедера на главной странице', async ({ page }) => {
    await page.goto(url);
    const header = new Header(page);
    await expect(header.logo).toBeVisible();
    await expect(header.currency).toBeVisible();
    await expect(header.language).toBeVisible();
    await expect(header.dropDownListCurrencyRub).toBeVisible();
    await expect(header.dropDownListLanguageEn).toBeVisible();
    await expect(header.dropDownListLanguageRu).toBeVisible();
    await expect(header.btnLogin).toBeVisible();
    await expect(header.btnContacts).toBeVisible();
    await expect(header.btnMore).toBeVisible();
    await expect(header.btnMain).toBeVisible();
    await expect(header.btnServices).toBeVisible();
    await expect(header.btnVacancy).toBeVisible();
    await expect(header.btnFreelancers).toBeVisible();
  });

  test('Переход на страницу Услуги', async ({ page }) => {
    await page.goto(url);
    const header = new Header(page);
    await header.btnServices.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/services');
  });

  test('Переход на страницу Вакансии', async ({ page }) => {
    await page.goto(url);
    const header = new Header(page);
    await header.btnVacancy.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/job-posts');
  });

  test('Переход на страницу Фрилансеры', async ({ page }) => {
    await page.goto(url);
    const header = new Header(page);
    await header.btnFreelancers.click();
    await expect(page.url()).toBe('https://freelance.quality-academy.ru/freelancers');
  });

  test('Выпадающий список у кнопки Еще', async ({ page }) => {
    await page.goto(url);
    const header = new Header(page);
    await header.btnMore.click();
    await expect(header.dropDownAboutUs).toBeVisible();
    await expect(header.dropDownBlog).toBeVisible();
    await expect(header.dropDownPrivacyPolicy).toBeVisible();
    await expect(header.dropDownTermsOfUse).toBeVisible();
    await expect(header.dropDownFAQ).toBeVisible();
  });

  test('Проверка текста "Подписаться на нашу рассылку" в Footer', async ({ page }) => {
    await page.goto(url);
    const footer = new Footer(page);
    await expect(footer.subscribeToNewsletter).toBeVisible();
    await expect(footer.paragraph).toBeVisible();
    await expect(footer.subtitle).toBeVisible();
  });

  test('Подписаться на рассылку', async ({ page }) => {
    const email = 'qqwerty@mail.ru';
    await page.goto(url);
    const footer = new Footer(page);
    await footer.fillInputEmail(email);
    await expect(footer.submitSubsribeText).toBeVisible();
  });
});
