//import * as test from 'node:test';
import { BankAccount } from '../../sprint_4/lesson_7_2/task_bank_account.js';

describe('Tests for BankAccount', function () {
  let initialBalance;
  let account;

  test('Проверяем баланс', () => {
    account = new BankAccount();
    initialBalance = 1000;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('Проверяем отрицательный баланс', () => {
    account = new BankAccount();
    initialBalance = -1000;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('Проверяем баланс = 0', () => {
    account = new BankAccount();
    initialBalance = 0;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('Проверяем баланс = 0.0009', () => {
    account = new BankAccount();
    initialBalance = 0.0009;
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем депозит, сумма больше 0', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = 100;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance + sum);
  });

  test('делаем депозит, сумма 0', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = 0;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем депозит с дробным числом', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = 100.533;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance + sum);
  });

  test('делаем депозит с отрицательной суммой', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = -100.5;
    account.deposit(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем несколько депозитов, баланс = 0.1', () => {
    account = new BankAccount();
    initialBalance = 0.1;
    let sum = 100;
    let sum_2 = 150;
    let sum_3 = 550.666;
    account.deposit(sum);
    account.deposit(sum_2);
    account.deposit(sum_3);
    expect(account.getBalance()).toBe(initialBalance + sum + sum_2 + sum_3);
  });

  test('делаем депозит, если баланс равен 0', () => {
    account = new BankAccount();
    initialBalance = 0;
    let sum = 1009999.5;
    account.deposit(sum);
    expect(account.getBalance()).toBe(sum);
  });

  test('делаем вывод, если баланс больше 0 и сумма меньше баланса', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = 10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance - sum);
  });

  test('делаем вывод, если баланс = 0 и сумма больше баланса', () => {
    account = new BankAccount();
    initialBalance = 0;
    let sum = 10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс отрицательный и сумма отрицательная', () => {
    account = new BankAccount();
    initialBalance = -1000;
    let sum = -10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма равна балансу', () => {
    account = new BankAccount();
    initialBalance = 1000;
    account.withdraw(initialBalance);
    expect(account.getBalance()).toBe(initialBalance - initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма больше баланса', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = initialBalance + 0.1;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод, если баланс больше 0 и сумма меньше баланса с дробным числом', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = 10.89;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance - sum);
  });

  test('делаем вывод, если баланс больше 0 и отрицательной суммой', () => {
    account = new BankAccount();
    initialBalance = 1000;
    let sum = -10;
    account.withdraw(sum);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test('делаем вывод несколько раз, если баланс больше 0 и сумма равна балансу', () => {
    account = new BankAccount();
    initialBalance = 1000;

    account.withdraw(initialBalance);
    expect(account.getBalance()).toBe(0);
    account.withdraw(initialBalance);
    expect(account.getBalance()).toBe(0);
  });
});
