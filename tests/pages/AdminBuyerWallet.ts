import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class AdminBuyerWallet extends BasePage {
  page: Page;
  titleWallet: Locator;
  btnControlPanel: Locator;
  textWallet: Locator;
  btnAddBalance: Locator;
  currentBalanceSum: Locator;
  currentBalanceText: Locator;
  currentBalanceIcon: Locator;
  totalBalanceText: Locator;
  totalBalanceSum: Locator;
  totalBalanceIcon: Locator;
  usedBalanceText: Locator;
  usedBalanceSum: Locator;
  usedBalanceIcon: Locator;
  walletTransactionText: Locator;
  sumColumn: Locator;
  columnGateway: Locator;
  columnTransaction: Locator;
  columnDate: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.titleWallet = page.getByRole('heading', { name: 'Кошелек' });
    this.btnControlPanel = page.getByRole('main').getByText('Панель управления');
    this.textWallet = page.getByRole('listitem').filter({ hasText: /^Кошелек$/ });
    this.btnAddBalance = page.getByRole('link', { name: 'Добавить баланс' });
    this.currentBalanceSum = page.locator(
      "//p[contains(text(), 'Текущий баланс')]/preceding-sibling::h3",
    );
    this.currentBalanceText = page.getByRole('paragraph').filter({ hasText: 'Текущий баланс' });
    this.currentBalanceIcon = page.locator('.dashboard-widget-icon').first();
    this.totalBalanceSum = page.locator(
      "//p[contains(text(), 'Общий баланс')]/preceding-sibling::h3",
    );
    this.totalBalanceText = page.getByRole('paragraph').filter({ hasText: 'Общий баланс' });
    this.totalBalanceIcon = page.locator('.dashboard-widget-icon').last();
    this.usedBalanceSum = page.locator(
      "//p[contains(text(), 'Использованный баланс')]/preceding-sibling::h3",
    );
    this.usedBalanceText = page.getByRole('paragraph').filter({ hasText: 'Использованный баланс' });
    this.usedBalanceIcon = page.locator('.dashboard-widget-icon').nth(2);
    this.walletTransactionText = page.getByRole('heading', { name: 'Транзакция кошелька' });
    this.sumColumn = page.getByRole('columnheader', { name: 'Сумма' });
    this.columnGateway = page.getByRole('columnheader', { name: 'Шлюз' });
    this.columnTransaction = page.getByRole('columnheader', { name: 'Транзакция' });
    this.columnDate = page.getByRole('columnheader', { name: 'Дата' });
  }
}
