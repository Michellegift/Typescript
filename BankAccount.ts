class BankAccount {
    private balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposited: $${amount}. New balance: $${this.balance}.`);
        } else {
            console.log("Deposit amount must be positive.");
        }
    }

    public getBalance(): number {
        return this.balance;
    }
}
const myAccount = new BankAccount(500);
myAccount.deposit(100);
console.log(`Current balance: $${myAccount.getBalance()}.`);
myAccount.deposit(-20); // Invalid deposit

