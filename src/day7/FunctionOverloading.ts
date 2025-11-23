
function add1(a:number,b:number):number;
function add1(a:number,b:number,c:number):number;
function add1(a:string,b:string):string;
function add1(a:any,b:any,c?:any):any
{
    if(c)
    {
        return a+b+c;
    }
    return a+b;
}

console.log(add1(10,20));
console.log(add1('A','B'));
console.log(add1(10,20,30));