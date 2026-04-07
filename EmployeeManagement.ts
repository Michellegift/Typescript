class Employee {
    protected _id: string;
    public firstName: string;
    public lastName: string;
    private _salary: number;
    private isMonthly: boolean;

    constructor(id: string, firstName: string, lastName: string, salary: number, isMonthly: boolean) {
        this._id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this._salary = salary;
        this.isMonthly = isMonthly;
    }

    public getFullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    public getAnnualSalary(): number {
        return this.isMonthly ? this._salary * 12 : this._salary;
    }

    protected calculateBonus(performanceScore: number): number {
        return performanceScore * 100;
    }
}

class Manager extends Employee {
    public department: string;

    constructor(id: string, firstName: string, lastName: string, salary: number, isMonthly: boolean, department: string) {
        super(id, firstName, lastName, salary, isMonthly);
        this.department = department;
    }

    public getAnnualSalary(): number {
        const baseSalary = super.getAnnualSalary();
        const managerBonus = 5000;
        return baseSalary + managerBonus;
    }

    public assignTasks(): void {
        console.log(`${this.getFullName()} is assigning tasks in the ${this.department} department.`);
    }
}

// Example usage:
const emp1 = new Employee("E001", "Mark", "Smith", 3000, true);
console.log(emp1.getFullName()); // Output: Mark Smith
console.log(emp1.getAnnualSalary()); // Output: 36000

const mgr1 = new Manager("M001", "Mary", "Marple", 5000, true, "Sales");
console.log(mgr1.getFullName()); // Output: Mary Marple
console.log(mgr1.getAnnualSalary()); // Output: 65000
mgr1.assignTasks(); // Output: Mary Marple is assigning tasks in the Sales department.