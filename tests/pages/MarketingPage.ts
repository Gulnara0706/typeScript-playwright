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
  serviceNotFound: Locator;
  serviceNotFoundParagraph: Locator;
  imageServiceNotFound: Locator;
  cardPromotionInSearch: Locator;
  cardTextForWebsite: Locator;
  cardContentPlanAndBlog: Locator;
  cardWritingArticlesForBlog: Locator;
  textInServiceCardFirst: Locator;
  sortButtonSelectAToB: Locator;
  sortButtonSelectBToA: Locator;
  cardSeoAudit: Locator;
  cardMaintainingSocialNetwork: Locator;
  categoriesCurrent: Locator;
  cardImage: Locator;
  cardImageBtnFavorite: Locator;
  cardPrice: Locator;
  cardTitle: Locator;
  cardRating: Locator;
  cardPhotoAuth: Locator;
  cardNameAuthor: Locator;
  toastErrorIcon: Locator;
  toastErrorText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainTitle = page.getByRole('heading', { level: 2, name: 'Наши услуги' });
    this.linkToMainPage = page.getByRole('link', { name: 'Главная' });
    this.ourServices = page.locator('.breadcrumb-item.active');
    this.inputSearch = page.getByTestId('services__services-filter-search');
    this.categories = page.locator('div.col-xl-auto .current').first();
    this.subcategories = page.locator('div.col-xl-auto .current').nth(1);
    this.sortDropdown = page.locator('div.col-xl-auto .current').nth(2);
    this.sortByRating = page.locator('div.col-xl-auto .current').nth(4);
    this.serviceCard = page.locator('.service-card.bg-white');
    this.listOfCategories = page.locator('.select-dropdown.open');
    this.serviceNotFound = page.getByRole('heading', { name: 'Извините!! Услуга не найдена' });
    this.serviceNotFoundParagraph = page.locator('#nav-grid .mb-4');
    this.imageServiceNotFound = page.getByAltText('listing-not-found').nth(0);
    this.cardPromotionInSearch = page.getByRole('link', {
      name: 'Продвижение в поисковых системах',
    });
    this.cardTextForWebsite = page.getByRole('link', { name: 'Тексты для сайта и лендингов' });
    this.cardContentPlanAndBlog = page.getByRole('link', {
      name: 'Контентный план и статьи для блога',
    });
    this.cardWritingArticlesForBlog = page.getByRole('link', {
      name: 'Написание статей для блога',
    });
    this.cardSeoAudit = page.getByRole('link', {
      name: 'SEO-аудит сайта',
    });
    this.cardMaintainingSocialNetwork = page.getByRole('link', {
      name: 'Ведение социальных сетей',
    });
    this.textInServiceCardFirst = page.locator('div#nav-grid h3.service-card-title').nth(0);
    this.sortButtonSelectAToB = page.locator('.select-dropdown.open li.option').nth(1);
    this.sortButtonSelectBToA = page.locator('.select-dropdown.open li.option').nth(2);
    this.categoriesCurrent = page.locator('.custom-style-select  .current').nth(0);
    this.cardImage = page.locator('.recently-view-card-img').nth(0);
    this.cardImageBtnFavorite = page.locator('.service-card-wishlist-btn').nth(0);
    this.cardPrice = page.locator('.service-card-price').nth(0);
    this.cardTitle = page.locator('.service-card-title').nth(0);
    this.cardRating = page.locator('.d-flex.align-items-center.gap-1').nth(0);
    this.cardPhotoAuth = page.locator('.custom-reletive').nth(0);
    this.cardNameAuthor = page.locator('.service-card .service-card-author-name').nth(0);
    this.toastErrorIcon = page.locator('.toast.toast-error');
    this.toastErrorText = page.locator('.toast-message');
  }

  async fillSearchInput(search: string): Promise<void> {
    await this.inputSearch.fill(search);
  }

  async checkAllCategories(text: string): Promise<void> {
    await expect(this.listOfCategories).toHaveText(text);
  }

  async checkTextFirstCard(text: string): Promise<void> {
    await expect(this.textInServiceCardFirst).toHaveText(text);
  }
}
