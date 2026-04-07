var Calculator = /** @class */ (function () {
    function Calculator() {
    }
    Calculator.prototype.add = function (a, b) {
        return a + b;
    };
    Calculator.prototype.subtract = function (a, b) {
        return a - b;
    };
    return Calculator;
}());
var calculator1 = new Calculator();
console.log(calculator1.add(5, 3)); // Output: 8
console.log(calculator1.subtract(10, 4)); // Output: 6
var calculator2 = new Calculator();
console.log(calculator2.add(10, 20)); // Output: 30
console.log(calculator2.subtract(50, 15)); // Output: 35
