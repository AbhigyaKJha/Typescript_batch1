class EmployeeDepartment extends EmployeeDetails
{

    getDepartement()
    {
        let d= new EmployeeDepartment('Rahul',1000,'IT');
        console.log(d.name);
        console.log(d.department);
    }
}