import type { Locator, Page } from '@playwright/test';
import { Footer } from './components/Footer.js';
import { Header } from './components/Header.js';

export class BasePage {
  page: Page;
  header: Header;
  footer: Footer;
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
    this.page = page;
    this.header = new Header(this.page);
    this.footer = new Footer(this.page);
    this.serviceCard = page.locator('.service-card.bg-white');
    this.imgFirstCard = page.locator('.recently-view-card-img').first();
    this.cardImageBtnFavorite = page.locator('.service-card-wishlist-btn').first();
    this.priceFirstCard = page.locator('.service-card-price').first();
    this.textInServiceCardFirst = page.locator('div#nav-grid h3.service-card-title').first();
    this.cardFirstPhotoAuth = page.locator('.custom-reletive').first();
    this.cardFirstNameAuth = page.locator('.service-card-author-name').first();
    this.verifiedBadgeFirstCard = page.locator('.varified-badge1').first();
    this.listOfSubCategories = page.locator('.select-dropdown.open li');
    this.sortByRecommended = page.locator('li').filter({ hasText: 'Рекомендуемые' });
  }
}
