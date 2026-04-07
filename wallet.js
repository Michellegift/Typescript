var Wallet = /** @class */ (function () {
    function Wallet(initialBalance) {
        this._balance = initialBalance;
    }
    Wallet.prototype.deposit = function (amount) {
        if (amount > 0) {
            this._balance += amount;
            console.log("Deposited: $".concat(amount, ". New balance: $").concat(this._balance, "."));
        }
        else {
            console.log("Deposit amount must be positive.");
        }
    };
    Wallet.prototype.withdraw = function (amount) {
        if (amount > 0 && amount <= this._balance) {
            this._balance -= amount;
            console.log("Withdrew: $".concat(amount, ". New balance: $").concat(this._balance, "."));
            return true;
        }
        else {
            console.log("Invalid withdrawal amount.");
            return false;
        }
    };
    Wallet.prototype.getBalance = function () {
        return this._balance;
    };
    return Wallet;
}());
var myWallet = new Wallet(200);
myWallet.deposit(50);
console.log("Current balance: $".concat(myWallet.getBalance(), "."));
myWallet.deposit(-10); // Invalid deposit
