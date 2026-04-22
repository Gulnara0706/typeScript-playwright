class User {
  constructor(
    public name: string,
    public age: number,
    public email: string,
  ) {}

  getInfo(): string {
    return `User: ${this.name}, age: ${this.age}, email: ${this.email}`;
  }
}

class BankAccount {
  constructor(
    public readonly accountNumber: string,
    public owner: string,
    private balance: number,
    protected lastOperationDate: Date | null,
  ) {}
  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error('Deposit amount is required');
    } else {
      this.balance += amount;
    }

    this.lastOperationDate = new Date();
  }

  withdraw(amount: number): boolean {
    if (this.balance >= amount) {
      this.balance -= amount;
      this.lastOperationDate = new Date();
      return true;
    } else {
      return false;
    }
  }

  getBalance(): number {
    return this.balance;
  }
}

class PremiumBankAccount extends BankAccount {
  public cashbackPercent: number;
  constructor(accountNumber: string, owner: string, balance: number, cashbackPercent: number) {
    super(accountNumber, owner, balance, null);
    this.cashbackPercent = cashbackPercent;
  }

  payWithCashback(amount: number): boolean {
    if (!this.withdraw(amount)) {
      return false;
    } else {
      const cashbackAmount = amount * (this.cashbackPercent / 100);
      this.deposit(cashbackAmount);
      return true;
    }
  }
}
