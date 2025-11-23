function printHello()
{
    console.log('Hello')
}

printHello();

//Anonymous Function: Without any name -> Store it in a variable
//You will have to call that function using the variable name


let message=function()
{
    console.log('Hello');
}
message();

let Addition= function(x:number, y:number):number{
    return x+y;
}

console.log(Addition(100,200));