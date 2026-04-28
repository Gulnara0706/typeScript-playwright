import { expect, type Locator, type Page } from '@playwright/test';

export class MarketingPage {
  page: Page;
  mainTitle: Locator;
  linkToMainPage: Locator;
  ourServices: Locator;
  inputSearch: Locator;
  categories: Locator;
  subcategories: Locator;
  sortDropdown: Locator;
  sortByRating: Locator;
  serviceCard: Locator;
  listOfCategories: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainTitle = page.getByRole('heading', { level: 2, name: 'Наши услуги' });
    this.linkToMainPage = page.getByRole('link', { name: 'Главная' });
    this.ourServices = page.locator('.breadcrumb-item.active');
    this.inputSearch = page.getByTestId('services__services-filter-search');
    this.categories = page.locator('div.col-xl-auto .current').first();
    this.subcategories = page.locator('div.col-xl-auto .current').nth(2);
    this.sortDropdown = page.locator('div.col-xl-auto .current').nth(3);
    this.sortByRating = page.locator('div.col-xl-auto .current').nth(4);
    this.serviceCard = page.locator('.service-card.bg-white');
    this.listOfCategories = page.getByRole('list');
  }

  async fillSearchInput(search: string): Promise<void> {
    await this.inputSearch.fill(search);
  }

  async serviceCardCheckText(text: string): Promise<void> {
    await expect(this.serviceCard).toContainText(text);
  }

  async checkAllCategories(text: string[]): Promise<void> {
    await expect(this.listOfCategories).toHaveText(text);
  }
}
