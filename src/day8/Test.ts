class Person
{
    name:string;
    age:number;

    /*constructor(name:string,age:number)
    {
        this.name=name;
        this.age=age;
    }*/

    constructor();
    constructor(name:string);
    constructor(name:string, age:number);
    constructor(name?:string, age?:number)
    {
        this.name=name ?? 'Abhigya';
        this.age=age ?? 30;
    }
    


}

let p1= new Person('Rahul',40);//no-arg constructor
console.log(p1.name);
console.log(p1.age);