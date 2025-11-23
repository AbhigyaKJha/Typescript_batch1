// Create a function which will add 2 numbers

function add()
{
    let a=10;
    let b=20;
    console.log(a+b);
}

function addTwoValues( a:number,  b:number)
{
    let result= a+b;
    console.log(result)
}

add();
addTwoValues(100,200);

function printName(firstName:string, lastName:string)
{
    console.log('First Name: ',firstName, ' LastName: ',lastName);
}

printName('Abhigya','Jha');