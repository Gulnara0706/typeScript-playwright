import type { Locator, Page } from '@playwright/test';
import { MarketingPage } from '../MarketingPage.js';

export class Footer extends MarketingPage {
  page: Page;
  logoLink: Locator;
  subscribeToNewsletter: Locator;
  paragraph: Locator;
  subtitle: Locator;
  inputEmail: Locator;
  btnSubscribe: Locator;
  categoriesOfServices: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.logoLink = page.locator('.d-block.mb-4');
    this.subscribeToNewsletter = page
      .locator('h3')
      .filter({ hasText: 'Подписаться на нашу рассылку' });
    this.paragraph = page
      .locator('p')
      .filter({ hasText: 'Мы будем держать вас в курсе лучших новых вакансий.' });
    this.subtitle = page.locator('p').filter({
      hasText:
        'Мы — платформа для поиска и найма IT-фрилансеров. Соединяем талантливых специалистов с компаниями, которым нужны качественные услуги в сфере разработки, тестирования, дизайна и других IT-направлений.',
    });
    this.inputEmail = page.getByTestId('services__footer-newsletter-email');
    this.btnSubscribe = page.getByTestId('services__footer-newsletter-submit');
    this.categoriesOfServices = page.locator('h3').filter({ hasText: 'Категории услуг' });
  }
}
