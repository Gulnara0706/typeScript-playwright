export class BankAccount {
  #balance;
  constructor(balance) {
    this.#balance = balance;
  }

  getBalance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
    }
  }
}

const startBalance = new BankAccount(1000);
startBalance.deposit(500);
console.log(startBalance.getBalance());
startBalance.withdraw(300);
console.log('Финальный баланс:', startBalance.getBalance());
