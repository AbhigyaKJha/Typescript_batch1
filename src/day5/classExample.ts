export class Person
{
    name:string;//instance variable
    age:number;//instance variable

    constructor(name:string,age:number)
    {
        this.name=name;
        this.age=age;
    }

     public greet() {
        console.log(`Hello, ${this.name}! You are ${this.age} years old`)
    }

}
