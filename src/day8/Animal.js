"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Animals = void 0;
var Animals = /** @class */ (function () {
    function Animals() {
        this.size = 20;
        console.log('Animals class no-arg constructor');
    }
    Animals.prototype.run = function () {
        console.log('Run Function of Animals class');
    };
    return Animals;
}());
exports.Animals = Animals;
