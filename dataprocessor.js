function calculateTotal(items) {
    var total = 0;
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        total += item.quantity * item.unitPrice;
    }
    return total;
}
var cartItems = [
    { name: "Laptop", quantity: 2, unitPrice: 50000 },
    { name: "Mouse", quantity: 3, unitPrice: 500 }
];
console.log("Total Price: " + calculateTotal(cartItems));
