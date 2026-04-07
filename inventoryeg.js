var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var InventoryItem = /** @class */ (function () {
    function InventoryItem(itemId, name, quantity) {
        this.itemId = itemId;
        this.name = name;
        this._quantity = quantity;
    }
    InventoryItem.prototype.addStock = function (amount) {
        if (amount > 0) {
            this._quantity += amount;
            this.logStockChange('add', amount);
        }
    };
    InventoryItem.prototype.removeStock = function (amount) {
        if (amount > 0 && this._quantity >= amount) {
            this._quantity -= amount;
            this.logStockChange('remove', amount);
            return true;
        }
        return false;
    };
    InventoryItem.prototype.getCurrentQuantity = function () {
        return this._quantity;
    };
    // Protected method for logging stock changes (accessible to subclasses only)
    InventoryItem.prototype.logStockChange = function (type, amount) {
        console.log("[".concat(this.itemId, "] ").concat(type === 'add' ? 'Added' : 'Removed', " ").concat(amount, " units. New quantity: ").concat(this._quantity));
    };
    return InventoryItem;
}());
// Derived class for electronic items with warranty information
var ElectronicItem = /** @class */ (function (_super) {
    __extends(ElectronicItem, _super);
    function ElectronicItem(itemId, name, quantity, warrantyMonths) {
        var _this = _super.call(this, itemId, name, quantity) || this;
        _this.warrantyMonths = warrantyMonths;
        return _this;
    }
    // Override addStock to add electronic-specific logging
    ElectronicItem.prototype.addStock = function (amount) {
        _super.prototype.addStock.call(this, amount);
        console.log("Electronic item \"".concat(this.name, "\" stock updated. Warranty: ").concat(this.warrantyMonths, " months"));
    };
    return ElectronicItem;
}(InventoryItem));
// Demonstrate functionality
var item1 = new InventoryItem('ITEM001', 'Computers', 10);
console.log("Initial quantity: ".concat(item1.getCurrentQuantity()));
item1.addStock(5);
item1.removeStock(3);
console.log("Final quantity: ".concat(item1.getCurrentQuantity()));
var item2 = new ElectronicItem('ELEC001', 'Laptop', 5, 24);
console.log("\nInitial electronic item quantity: ".concat(item2.getCurrentQuantity()));
item2.addStock(2);
item2.removeStock(1);
console.log("Final electronic item quantity: ".concat(item2.getCurrentQuantity()));
