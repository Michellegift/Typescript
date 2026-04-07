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
var Employee = /** @class */ (function () {
    function Employee(id, firstName, lastName, salary, isMonthly) {
        this._id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this._salary = salary;
        this.isMonthly = isMonthly;
    }
    Employee.prototype.getFullName = function () {
        return "".concat(this.firstName, " ").concat(this.lastName);
    };
    Employee.prototype.getAnnualSalary = function () {
        return this.isMonthly ? this._salary * 12 : this._salary;
    };
    Employee.prototype.calculateBonus = function (performanceScore) {
        return performanceScore * 100;
    };
    return Employee;
}());
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager(id, firstName, lastName, salary, isMonthly, department) {
        var _this = _super.call(this, id, firstName, lastName, salary, isMonthly) || this;
        _this.department = department;
        return _this;
    }
    Manager.prototype.getAnnualSalary = function () {
        var baseSalary = _super.prototype.getAnnualSalary.call(this);
        var managerBonus = 5000;
        return baseSalary + managerBonus;
    };
    Manager.prototype.assignTasks = function () {
        console.log("".concat(this.getFullName(), " is assigning tasks in the ").concat(this.department, " department."));
    };
    return Manager;
}(Employee));
// Example usage:
var emp1 = new Employee("E001", "Mark", "Smith", 3000, true);
console.log(emp1.getFullName()); // Output: Mark Smith
console.log(emp1.getAnnualSalary()); // Output: 36000
var mgr1 = new Manager("M001", "Mary", "Marple", 5000, true, "Sales");
console.log(mgr1.getFullName()); // Output: Mary Marple
console.log(mgr1.getAnnualSalary()); // Output: 65000
mgr1.assignTasks(); // Output: Mary Marple is assigning tasks in the Sales department.
