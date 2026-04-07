interface item {
    name: string,
    quantity: number,
    unitPrice: number
}

function calculateTotal(items: item[]): number {
    let total = 0;
    for (let item of items) {
        total += item.quantity * item.unitPrice;
    }
    return total;
}
const cartItems: item[] = [
    { name: "Laptop", quantity: 2, unitPrice: 50000 },
    { name: "Mouse", quantity: 3, unitPrice: 500 }
];
console.log("Total Price: " + calculateTotal(cartItems));
