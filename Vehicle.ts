class Vehicle {
    protected _speed: number;

    constructor(speed: number) {
        this._speed = speed;
    }
    protected getSpeed(): number {
        return this._speed;
    }

}
class SportsCar extends Vehicle {
    constructor(speed: number) {
        super(speed);
    }
    public accelerate(value: number): void {
        this._speed += value;
        console.log(`Sports car speed: ${this.getSpeed()} `);
    }
}

const ferrari = new SportsCar(100);
ferrari.accelerate(50);