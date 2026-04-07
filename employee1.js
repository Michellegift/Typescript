var employee1 = { id: 101, name: 'John', department: "IT", isManage: true };
var employee2 = { id: 102, name: 'Jane', department: "HR", isManage: false };
function displayEmployee(emp) {
    console.log("ID: ".concat(emp.id, ", Name: ").concat(emp.name, ", Department: ").concat(emp.department, ", Manager: ").concat(emp.isManage));
}
