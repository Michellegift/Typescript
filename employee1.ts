interface Employee {
    id: number,
    name: string,
    department: string
    isManage: boolean
}
let employee1: Employee = { id: 101, name: 'John', department: "IT", isManage: true }
let employee2: Employee = { id: 102, name: 'Jane', department: "HR", isManage: false }
function displayEmployee(emp: Employee): void {
    console.log(`ID: ${emp.id}, Name: ${emp.name}, Department: ${emp.department}, Manager: ${emp.isManage}`)
}