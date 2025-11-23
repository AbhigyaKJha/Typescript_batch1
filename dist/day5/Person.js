"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Personn = void 0;
class Personn {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`Hello, ${this.name}! You are ${this.age} years old`);
    }
}
exports.Personn = Personn;
let person1 = new Personn('Abhigya', 35);
person1.greet();
let person2 = new Personn('Rahul', 40);
person2.greet();
