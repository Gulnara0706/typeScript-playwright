import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class AdminBuyerWalletAddBalance extends BasePage {
  page: Page;
  titleAddBalance: Locator;
  inputSum: Locator;
  btnChooseCard: Locator;
  stripeCard: Locator;
  titleTestCards: Locator;
  btnPayNow: Locator;
  inputNumberCard: Locator;
  inputExpirationMonth: Locator;
  inputExpirationYear: Locator;
  inputCVC: Locator;
  succesfulPaymentText: Locator;
  errorPaymentText: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.titleAddBalance = page.getByRole('heading', { name: 'Добавить баланс' });
    this.inputSum = page.getByPlaceholder('Минимум 100 руб.');
    this.btnChooseCard = page.getByRole('combobox', { name: 'Платежный шлюз *' });
    this.stripeCard = page.locator('select', { hasText: 'Stripe' });
    this.titleTestCards = page.getByRole('heading', { name: '💳 Тестовые карты' });
    this.btnPayNow = page.getByRole('button', { name: 'Оплатить сейчас' });
    this.inputNumberCard = page.getByPlaceholder('Номер карты');
    this.inputExpirationMonth = page.getByPlaceholder('Месяц истечения');
    this.inputExpirationYear = page.getByPlaceholder('Год истечения');
    this.inputCVC = page.getByPlaceholder('CVC');
    this.succesfulPaymentText = page
      .locator('div')
      .filter({ hasText: 'Оплата добавлена в ваш кошелек' });
    this.errorPaymentText = page.getByText('ОШИБКА СЕРВЕРА (СИМУЛЯЦИЯ): FAIL-500.');
  }
}
