import { type Locator, type Page } from '@playwright/test';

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
    this.subcategories = page.locator('div').filter({ hasText: 'Подкатегории' });
    this.sortDropdown = page.locator('span').filter({ hasText: 'По умолчанию' });
    this.sortByRating = page.locator('div').filter({ hasText: 'По рейтингу' });
    this.serviceCard = page.locator('.service-card.bg-white');
    this.listOfCategories = page.locator('.select-dropdown.open');
    this.serviceNotFound = page.getByRole('heading', { name: 'Извините!! Услуга не найдена' });
    this.serviceNotFoundParagraph = page.locator('#nav-grid .mb-4');
    this.imageServiceNotFound = page.getByAltText('listing-not-found').first();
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
    this.textInServiceCardFirst = page.locator('div#nav-grid h3.service-card-title').first();
    this.sortButtonSelectAToB = page.locator('li').filter({ hasText: 'От А до Я (ВОЗР)' });
    this.sortButtonSelectBToA = page.locator('li').filter({ hasText: 'От Я до А (УБЫВ)' });
    this.categoriesCurrent = page.locator('.custom-style-select  .current').first();
    this.cardImage = page.locator('.recently-view-card-img').first();
    this.cardImageBtnFavorite = page.locator('.service-card-wishlist-btn').first();
    this.cardPrice = page.locator('.service-card-price').first();
    this.cardTitle = page.locator('.service-card-title').first();
    this.cardRating = page.locator('.d-flex.align-items-center.gap-1').first();
    this.cardPhotoAuth = page.locator('.custom-reletive').first();
    this.cardNameAuthor = page.locator('.service-card .service-card-author-name').first();
    this.toastErrorIcon = page.locator('.toast.toast-error');
    this.toastErrorText = page.locator('.toast-message');
  }

  async fillSearchInput(search: string): Promise<void> {
    await this.inputSearch.fill(search);
  }
import {MainPage} from "./MainPage.js";

export class MarketingPage extends MainPage {

}