import { expect, test } from '@playwright/test';
import { AdminBuyerWallet } from '../pages/AdminBuyerWallet.js';
import { AdminBuyerWalletAddBalance } from '../pages/AdminBuyerWalletAddBalance.js';
import { AdminLogin } from '../pages/AdminLogin.js';
import { MainPage } from '../pages/MainPage.js';

test.describe('Проверка страницы', () => {
  const url = 'https://freelance.quality-academy.ru';
  let adminBuyerWallet: AdminBuyerWallet;
  let adminBuyerAddBalance: AdminBuyerWalletAddBalance;
  let adminLogin: AdminLogin;
  let mainPage: MainPage;
  const email = '****';
  const password = '****';
  const visaSuccessNumber = '4242 4242 4242 4242';
  const visaSuccessExpirationMonth = '12';
  const visaSuccessExpirationYear = '34';
  const visaSuccessCvc = '123';
  const visaUnSuccessNumber = '4000 0000 0000 9995';

  test.beforeEach(async ({ page }) => {
    adminBuyerWallet = new AdminBuyerWallet(page);
    adminBuyerAddBalance = new AdminBuyerWalletAddBalance(page);
    adminLogin = new AdminLogin(page);
    mainPage = new MainPage(page);
    await page.goto(url);
    await mainPage.header.btnLogin.click();
    await adminLogin.adminLogin(email, password);
    await mainPage.sideMenu.walletPage.click();
  });

  test('Проверка элементов на странице', async () => {
    await expect(adminBuyerWallet.titleWallet).toBeVisible();
    await expect(adminBuyerWallet.btnControlPanel).toBeVisible();
    await expect(adminBuyerWallet.textWallet).toBeVisible();
    await expect(adminBuyerWallet.btnAddBalance).toBeVisible();
    await expect(adminBuyerWallet.currentBalanceSum).toBeVisible();
    await expect(adminBuyerWallet.currentBalanceText).toBeVisible();
    await expect(adminBuyerWallet.currentBalanceIcon).toBeVisible();
    await expect(adminBuyerWallet.totalBalanceText).toBeVisible();
    await expect(adminBuyerWallet.totalBalanceSum).toBeVisible();
    await expect(adminBuyerWallet.totalBalanceIcon).toBeVisible();
    await expect(adminBuyerWallet.usedBalanceText).toBeVisible();
    await expect(adminBuyerWallet.usedBalanceSum).toBeVisible();
    await expect(adminBuyerWallet.usedBalanceIcon).toBeVisible();
    await expect(adminBuyerWallet.walletTransactionText).toBeVisible();
    await expect(adminBuyerWallet.sumColumn).toBeVisible();
    await expect(adminBuyerWallet.columnGateway).toBeVisible();
    await expect(adminBuyerWallet.columnTransaction).toBeVisible();
    await expect(adminBuyerWallet.columnDate).toBeVisible();
  });

  test('Пополнение кошелька', async () => {
    await adminBuyerWallet.btnAddBalance.click();
    await expect(adminBuyerAddBalance.titleAddBalance).toBeVisible();
    await adminBuyerAddBalance.inputSum.fill('200');
    await adminBuyerAddBalance.btnChooseCard.click();
    await adminBuyerAddBalance.stripeCard.click();
    await expect(adminBuyerAddBalance.titleAddBalance).toBeVisible();
    await adminBuyerAddBalance.btnPayNow.click();
    await adminBuyerAddBalance.inputNumberCard.fill(visaSuccessNumber);
    await adminBuyerAddBalance.inputExpirationMonth.fill(visaSuccessExpirationMonth);
    await adminBuyerAddBalance.inputExpirationYear.fill(visaSuccessExpirationYear);
    await adminBuyerAddBalance.inputCVC.fill(visaSuccessCvc);
    await adminBuyerAddBalance.btnPayNow.click();
    await expect(adminBuyerAddBalance.succesfulPaymentText).toBeVisible();
  });

  test('Недостаточно средств', async () => {
    await adminBuyerWallet.btnAddBalance.click();
    await expect(adminBuyerAddBalance.titleAddBalance).toBeVisible();
    await adminBuyerAddBalance.inputSum.fill('200');
    await adminBuyerAddBalance.btnChooseCard.click();
    await adminBuyerAddBalance.stripeCard.click();
    await adminBuyerAddBalance.inputSum.fill('200');
    await adminBuyerAddBalance.btnPayNow.click();
    await adminBuyerAddBalance.inputNumberCard.fill(visaUnSuccessNumber);
    await adminBuyerAddBalance.inputExpirationMonth.fill(visaSuccessExpirationMonth);
    await adminBuyerAddBalance.inputExpirationYear.fill(visaSuccessExpirationYear);
    await adminBuyerAddBalance.inputCVC.fill(visaSuccessCvc);
    await adminBuyerAddBalance.btnPayNow.click();
    await expect(adminBuyerAddBalance.errorPaymentText).toBeVisible();
  });
});
