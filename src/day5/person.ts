export class Personn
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

let person1= new Personn('Abhigya',35);
person1.greet();

let person2= new Personn('Rahul',40);
person2.greet();