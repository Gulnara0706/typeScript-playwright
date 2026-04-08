import { BankAccount } from '../../sprint_4/lesson_7_2/task_bank_account.js';

describe('Tests for BankAccount', function () {
  let initialBalance;
  let account;

  beforeEach(() => {
    account = new BankAccount();
  });

  test('Проверяем баланс', () => {
    initialBalance = 1000;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('Проверяем отрицательный баланс', () => {
    initialBalance = -1000;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('Проверяем баланс = 0', () => {
    initialBalance = 0;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('Проверяем баланс = 0.0009', () => {
    initialBalance = 0.0009;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем депозит, сумма больше 0', () => {
    initialBalance = 1000;
    let sum = 100;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance + sum);
  });

  test('делаем депозит, сумма 0', () => {
    initialBalance = 1000;
    let sum = 0;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем депозит с дробным числом', () => {
    initialBalance = 1000;
    let sum = 100.533;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance + sum);
  });

  test('делаем депозит с отрицательной суммой', () => {
    initialBalance = 1000;
    let sum = -100.5;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем несколько депозитов, баланс = 0.1', () => {
    initialBalance = 0.1;
    let sum = 100;
    let sum_2 = 150;
    let sum_3 = 550.666;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance + sum + sum_2 + sum_3);
  });

  test('делаем депозит, если баланс равен 0', () => {
    initialBalance = 0;
    let sum = 1009999.5;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма меньше баланса', () => {
    initialBalance = 1000;
    let sum = 10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance - sum);
  });

  test('делаем вывод, если баланс = 0 и сумма больше баланса', () => {
    initialBalance = 0;
    let sum = 10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс отрицательный и сумма отрицательная', () => {
    initialBalance = -1000;
    let sum = -10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма равна балансу', () => {
    initialBalance = 1000;
    account.withdraw(initialBalance);
    expect(account.getBalance()).toBe(initialBalance - initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма больше баланса', () => {
    initialBalance = 1000;
    let sum = initialBalance + 0.1;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма меньше баланса с дробным числом', () => {
    initialBalance = 1000;
    let sum = 10.89;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance - sum);
  });

  test('делаем вывод, если баланс больше 0 и отрицательной суммой', () => {
    initialBalance = 1000;
    let sum = -10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance - sum); // баг в функции
  });

  test('делаем вывод несколько раз, если баланс больше 0 и сумма равна балансу', () => {
    initialBalance = 1000;

    account.withdraw(initialBalance);
    expect(account.getBalance()).toBe(0);
    account.withdraw(initialBalance);
    expect(account.getBalance()).toBe(0);
  });
});
