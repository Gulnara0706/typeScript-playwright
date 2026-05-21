import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage.js';

export class Footer extends BasePage {
  page: Page;
  logoLink: Locator;
  subscribeToNewsletter: Locator;
  paragraph: Locator;
  subtitle: Locator;
  inputEmail: Locator;
  btnSubscribe: Locator;
  categoriesOfServices: Locator;
  submitSubsribeText: Locator;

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
    this.inputEmail = page.getByRole('textbox', { name: 'Введите ваш адрес электронной почты' });
    this.btnSubscribe = page.getByRole('button', { name: 'Подписаться' });
    this.categoriesOfServices = page.locator('h3').filter({ hasText: 'Категории услуг' });
    this.submitSubsribeText = page
      .locator('p')
      .filter({ hasText: 'Ссылка для подтверждения отправлена на вашу электронную почту' });
  }
  async fillInputEmail(email: string): Promise<void> {
    await this.inputEmail.fill(email);
    await this.btnSubscribe.click();
  }
}
