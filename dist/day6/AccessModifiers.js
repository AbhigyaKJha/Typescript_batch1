class EmployeeDetails {
    constructor(name, salary, department) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
    getEmployeeDetails() {
        new EmployeeDetails('', 10, '');
        console.log(`Name: ${this.name} :: Salary: ${this.salary} :: Department: ${this.department} :: Company Name: ${EmployeeDetails.companyName}`);
    }
}
EmployeeDetails.companyName = 'Way2Automation';
let employee1 = new EmployeeDetails('Abhigya', 1000, 'Engineering');
employee1.getEmployeeDetails();
console.log(employee1.name);
//console.log(EmployeeDetails.companyName);
//console.log(employee1.salary);
//console.log(employee1.department);
