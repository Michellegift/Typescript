class animal {
    protected name: string;
    protected makeSound: string;

    constructor(name: string, makeSound: string) {
        this.name = name;
        this.makeSound = makeSound;
    }
}
class Dog extends animal {
    constructor(name: string, makeSound: string) {
        super(name, makeSound);
    }
    public bark(): void {
        console.log(`${this.name} says: ${this.makeSound}`);
    }
}
const myDog = new Dog("Wolf", "Woof!");
myDog.bark();
