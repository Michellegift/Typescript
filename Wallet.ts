class Wallet {
    private _balance: number;
    constructor(initialBalance: number) {
        this._balance = initialBalance;
    }
    public deposit(amount: number): void {
        if (amount > 0) {
            this._balance += amount;
            console.log(`Deposited: $${amount}. New balance: $${this._balance}.`);
        } else {
            console.log("Deposit amount must be positive.");
        }
    }

    public withdraw(amount: number): boolean {
        if (amount > 0 && amount <= this._balance) {
            this._balance -= amount;
            console.log(`Withdrew: $${amount}. New balance: $${this._balance}.`);
            return true;
        } else {
            console.log("Invalid withdrawal amount.");
            return false;
        }
    }
    public getBalance(): number {
        return this._balance;
    }
}
const myWallet = new Wallet(200);
myWallet.deposit(50);
console.log(`Current balance: $${myWallet.getBalance()}.`);
myWallet.deposit(-10); // Invalid deposit