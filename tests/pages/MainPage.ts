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
  serviceCard: Locator;
  imgFirstCard: Locator;
  cardImageBtnFavorite: Locator;
  priceFirstCard: Locator;
  textInServiceCardFirst: Locator;
  cardFirstPhotoAuth: Locator;
  cardFirstNameAuth: Locator;
  verifiedBadgeFirstCard: Locator;
  listOfSubCategories: Locator;
  sortByRecommended: Locator;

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
    this.sortByRecommended = page.locator('li').filter({ hasText: 'Рекомендуемые' });
    this.serviceCard = page.locator('.service-card.bg-white');
    this.imgFirstCard = page.locator('.recently-view-card-img').first();
    this.cardImageBtnFavorite = page.locator('.service-card-wishlist-btn').first();
    this.priceFirstCard = page.locator('.service-card-price').first();
    this.textInServiceCardFirst = page.locator('div#nav-grid h3.service-card-title').first();
    this.cardFirstPhotoAuth = page.locator('.custom-reletive').first();
    this.cardFirstNameAuth = page.locator('.service-card-author-name').first();
    this.verifiedBadgeFirstCard = page.locator('.varified-badge1').first();
    this.listOfSubCategories = page.locator('.select-dropdown.open li');
  }

  async fillSearchInput(search: string): Promise<void> {
    await this.inputSearch.fill(search);
  }
}
