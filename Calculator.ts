class Calculator {
    add(a: number, b: number): number {
        return a + b;
    }
    subtract(a: number, b: number): number {
        return a - b;
    }
}
const calculator1 = new Calculator();
console.log(calculator1.add(5, 3)); // Output: 8
console.log(calculator1.subtract(10, 4)); // Output: 6

const calculator2 = new Calculator();
console.log(calculator2.add(10, 20)); // Output: 30
console.log(calculator2.subtract(50, 15)); // Output: 35



