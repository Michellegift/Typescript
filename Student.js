var Student = /** @class */ (function () {
    function Student(marks) {
        this.marks = marks;
    }
    Student.prototype.setMarks = function (marks) {
        this.marks = marks;
    };
    Student.prototype.getMarks = function () {
        return this.marks;
    };
    Student.prototype.showMarks = function (marks) {
        if (marks > 74 && marks <= 100) {
            console.log("showMarks: ".concat(marks));
            return "pass";
        }
        else {
            marks < 75 && marks >= 0;
            console.log("showMarks: ".concat(marks));
            return "fail";
        }
    };
    return Student;
}());
var Student1 = new Student(85);
console.log(Student1.showMarks(85)); // Output: showMarks: 85, true
console.log(Student1.showMarks(70)); // Output: showMarks: 70, false
