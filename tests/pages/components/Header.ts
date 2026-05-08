import { type Locator, type Page } from '@playwright/test';
import { ArchitecturePage } from '../ArchitecturePage.js';

export class Header extends ArchitecturePage {
  page: Page;
  logo: Locator;
  currency: Locator;
  language: Locator;
  dropDownListCurrencyRub: Locator;
  dropDownListLanguageEn: Locator;
  dropDownListLanguageRu: Locator;
  btnLogin: Locator;
  btnMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.logo = page.getByTestId('services__nav-logo');
    this.currency = page.getByTestId('services__currency-form');
    this.language = page.getByTestId('services__language-form');
    this.dropDownListCurrencyRub = page.locator('li').filter({ hasText: 'RUB' });
    this.dropDownListLanguageEn = page.locator('li').filter({ hasText: 'English' });
    this.dropDownListLanguageRu = page.locator('li').filter({ hasText: 'Russian' });
    this.btnLogin = page.getByRole('link', { name: 'Войти' });
    this.btnMenu = page.getByRole('button', { name: 'Toggle navigation"' });
  }
}
