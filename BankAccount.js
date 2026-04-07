var BankAccount = /** @class */ (function () {
    function BankAccount(initialBalance) {
        this.balance = initialBalance;
    }
    BankAccount.prototype.deposit = function (amount) {
        if (amount > 0) {
            this.balance += amount;
            console.log("Deposited: $".concat(amount, ". New balance: $").concat(this.balance, "."));
        }
        else {
            console.log("Deposit amount must be positive.");
        }
    };
    BankAccount.prototype.getBalance = function () {
        return this.balance;
    };
    return BankAccount;
}());
var myAccount = new BankAccount(500);
myAccount.deposit(100);
console.log("Current balance: $".concat(myAccount.getBalance(), "."));
myAccount.deposit(-20); // Invalid deposit
