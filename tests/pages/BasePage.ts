import type { Locator, Page } from '@playwright/test';

export class BasePage {
  page: Page;
  mainTitle: Locator;
  linkToMainPage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainTitle = page.getByRole('heading', { level: 2, name: 'Наши услуги' });
    this.linkToMainPage = page.getByRole('link', { name: 'Главная' });
  }
}
