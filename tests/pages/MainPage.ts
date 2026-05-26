import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { Footer } from './components/Footer.js';
import { Header } from './components/Header.js';

export class MainPage extends BasePage {
  header: Header;
  footer: Footer;
  mainTitle: Locator;
  linkToMainPage: Locator;
  inputSearch: Locator;
  categories: Locator;
  subcategories: Locator;
  sortDropdown: Locator;
  sortText: Locator;
  sortByRating: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.header = new Header(this.page);
    this.footer = new Footer(this.page);
    this.mainTitle = page.getByRole('heading', { level: 2, name: 'Наши услуги' });
    this.linkToMainPage = page.getByLabel('breadcrumb').getByRole('link', { name: 'Главная' });
    this.inputSearch = page.getByTestId('services__services-filter-search');
    this.categories = page.locator('div.col-xl-auto .current').first();
    this.subcategories = page.locator('span').filter({ hasText: 'Подкатегории' });
    this.sortDropdown = page.locator('span').filter({ hasText: 'По умолчанию' });
    this.sortText = page.locator('label').filter({ hasText: 'Сортировать по:' });
    this.sortByRating = page.locator('span').filter({ hasText: 'По рейтингу' });

  }

  async fillSearchInput(search: string): Promise<void> {
    await this.inputSearch.fill(search);
  }
}
