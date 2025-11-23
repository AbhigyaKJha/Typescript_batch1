var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name !== null && name !== void 0 ? name : 'Abhigya';
        this.age = age !== null && age !== void 0 ? age : 30;
    }
    return Person;
}());
var p1 = new Person('Rahul', 40); //no-arg constructor
console.log(p1.name);
console.log(p1.age);
