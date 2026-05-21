import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '../BasePage.js';

export class Header extends BasePage {
  page: Page;
  logo: Locator;
  currency: Locator;
  language: Locator;
  dropDownListCurrencyRub: Locator;
  dropDownListLanguageEn: Locator;
  dropDownListLanguageRu: Locator;
  btnLogin: Locator;
  btnMenu: Locator;
  btnContacts: Locator;
  btnMore: Locator;
  btnMain: Locator;
  btnServices: Locator;
  btnVacancy: Locator;
  btnFreelancers: Locator;
  dropDownAboutUs: Locator;
  dropDownBlog: Locator;
  dropDownPrivacyPolicy: Locator;
  dropDownTermsOfUse: Locator;
  dropDownFAQ: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.logo = page.getByTestId('home__nav-logo');
    this.currency = page.getByTestId('home__currency-form');
    this.language = page.getByTestId('home__language-form');
    this.dropDownListCurrencyRub = page.locator('li').filter({ hasText: 'RUB' });
    this.dropDownListLanguageEn = page.locator('li').filter({ hasText: 'English' });
    this.dropDownListLanguageRu = page.locator('li').filter({ hasText: 'Russian' });
    this.btnLogin = page.getByRole('link', { name: 'Войти' });
    this.btnMenu = page.getByRole('button', { name: 'Toggle navigation' });
    this.btnContacts = page.getByTestId('home__nav-contact');
    this.btnMore = page.locator('li').filter({ hasText: 'Ещё' });
    this.btnMain = page.getByTestId('home__nav-home');
    this.btnServices = page.getByTestId('home__nav-services');
    this.btnVacancy = page.getByTestId('home__nav-job-posts');
    this.btnFreelancers = page.getByTestId('home__nav-freelancers');
    this.dropDownAboutUs = page.getByRole('link', { name: 'О Нас' }).first();
    this.dropDownBlog = page.getByRole('listitem').filter({ hasText: 'Блог' }).nth(1);
    this.dropDownPrivacyPolicy = page
      .getByRole('contentinfo')
      .getByRole('listitem')
      .filter({ hasText: 'Политика конфиденциальности' });

    this.dropDownTermsOfUse = page
      .getByRole('contentinfo')
      .getByRole('listitem')
      .filter({ hasText: 'Условия использования' });
    this.dropDownFAQ = page
      .getByRole('contentinfo')
      .getByRole('listitem')
      .filter({ hasText: 'FAQ' });
  }
}
