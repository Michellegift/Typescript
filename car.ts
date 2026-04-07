class Car {
    brand: string;
    model: string;
    year: number;
    constructor(brand: string, model: string, year: number) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    showCar(): string {
        return `${this.brand} ${this.year} ${this.model}.`;
    }
}
const myCar = new Car("XYZ", "UD-225", 2024)
console.log(myCar.showCar());
myCar.model = "UD-300"
console.log(myCar.showCar());