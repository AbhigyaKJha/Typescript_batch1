/*
    try
    catch
    finally

*/

function divide(a:number, b:number):number 
{
   if(b==0)
   {
     throw new Error("Division by zero is not allowed");
   }


    return a/b;
}

try{
divide(10,0);
}
catch(e)
{
    console.log(e.message);
}
finally
{
    console.log('Finally block executed');
}
console.log('Hello');
