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
var Vehicle = /** @class */ (function () {
    function Vehicle(speed) {
        this._speed = speed;
    }
    Vehicle.prototype.getSpeed = function () {
        return this._speed;
    };
    return Vehicle;
}());
var SportsCar = /** @class */ (function (_super) {
    __extends(SportsCar, _super);
    function SportsCar(speed) {
        return _super.call(this, speed) || this;
    }
    SportsCar.prototype.accelerate = function (value) {
        this._speed += value;
        console.log("Sports car speed: ".concat(this.getSpeed(), " "));
    };
    return SportsCar;
}(Vehicle));
var ferrari = new SportsCar(100);
ferrari.accelerate(50);
