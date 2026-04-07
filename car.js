var Car = /** @class */ (function () {
    function Car(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    Car.prototype.showCar = function () {
        return "".concat(this.brand, " ").concat(this.year, " ").concat(this.model, ".");
    };
    return Car;
}());
var myCar = new Car("XYZ", "UD-225", 2024);
console.log(myCar.showCar());
myCar.model = "UD-300";
console.log(myCar.showCar());
