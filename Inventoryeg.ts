class InventoryItem {
    readonly itemId: string;
    public name: string;
    private _quantity: number;

    constructor(itemId: string, name: string, quantity: number) {
        this.itemId = itemId;
        this.name = name;
        this._quantity = quantity;
    }

    public addStock(amount: number): void {
        if (amount > 0) {
            this._quantity += amount;
            this.logStockChange('add', amount);
        }
    }

    public removeStock(amount: number): boolean {
        if (amount > 0 && this._quantity >= amount) {
            this._quantity -= amount;
            this.logStockChange('remove', amount);
            return true;
        }
        return false;
    }

    public getCurrentQuantity(): number {
        return this._quantity;
    }

    // Protected method for logging stock changes (accessible to subclasses only)
    protected logStockChange(type: 'add' | 'remove', amount: number): void {
        console.log(`[${this.itemId}] ${type === 'add' ? 'Added' : 'Removed'} ${amount} units. New quantity: ${this._quantity}`);
    }
}

// Derived class for electronic items with warranty information
class ElectronicItem extends InventoryItem {
    public warrantyMonths: number;

    constructor(itemId: string, name: string, quantity: number, warrantyMonths: number) {
        super(itemId, name, quantity);
        this.warrantyMonths = warrantyMonths;
    }

    // Override addStock to add electronic-specific logging
    public addStock(amount: number): void {
        super.addStock(amount);
        console.log(`Electronic item "${this.name}" stock updated. Warranty: ${this.warrantyMonths} months`);
    }
}

// Demonstrate functionality
const item1 = new InventoryItem('ITEM001', 'Computers', 10);
console.log(`Initial quantity: ${item1.getCurrentQuantity()}`);
item1.addStock(5);
item1.removeStock(3);
console.log(`Final quantity: ${item1.getCurrentQuantity()}`);

const item2 = new ElectronicItem('ELEC001', 'Laptop', 5, 24);
console.log(`\nInitial electronic item quantity: ${item2.getCurrentQuantity()}`);
item2.addStock(2);
item2.removeStock(1);
console.log(`Final electronic item quantity: ${item2.getCurrentQuantity()}`);