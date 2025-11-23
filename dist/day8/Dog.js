"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Animal_1 = require("./Animal");
class Dogg extends Animal_1.Animals {
    constructor() {
        super();
        this.size = 50;
        console.log('Dogg class no-arg constructor');
    }
    printing() {
        console.log(this.size);
        console.log(super.run());
    }
}
let d = new Dogg();
d.printing();
