class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    greet(): string {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}
const person = new Person("Ana", 30);
console.log(person.greet());