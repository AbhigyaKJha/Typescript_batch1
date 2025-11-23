class EmployeeDetails
{
    public name:string;//Accessible Everywhere
    private salary:number; //Accessible only with the class where declared
    protected department:string;// Accessible within the class and within the sub-class(Through inheritance)
    private static companyName:string='Way2Automation';

    constructor(name:string,salary:number,department:string)
    {
        this.name=name;
        this.salary=salary;
        this.department=department;
    }

    getEmployeeDetails()
    {
        new EmployeeDetails('',10,'');
        console.log(`Name: ${this.name} :: Salary: ${this.salary} :: Department: ${this.department} :: Company Name: ${EmployeeDetails.companyName}`);
    }


}

let employee1= new EmployeeDetails('Abhigya',1000,'Engineering');
employee1.getEmployeeDetails();
console.log(employee1.name);
//console.log(EmployeeDetails.companyName);
//console.log(employee1.salary);
//console.log(employee1.department);