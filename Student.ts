class Student {
    private marks: number;

    constructor(marks: number) {
        this.marks = marks;
    }
    public setMarks(marks: number): void {
        this.marks = marks;
    }
    public getMarks(): number {
        return this.marks;
    }
    public showMarks(marks: number): string {
        if (marks > 74 && marks <= 100) {
            console.log(`showMarks: ${marks}`);
            return "pass";
        } else {
            marks < 75 && marks >= 0;
            console.log(`showMarks: ${marks}`);
            return "fail";
        }
    }

}
const Student1 = new Student(85);
console.log(Student1.showMarks(85)); // Output: showMarks: 85, true
console.log(Student1.showMarks(70)); // Output: showMarks: 70, false