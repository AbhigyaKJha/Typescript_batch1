"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PageContext = void 0;
var PageContext = /** @class */ (function () {
    function PageContext() {
    }
    PageContext.prototype.click = function () {
        console.log('Click() of WebDriver is executed');
    };
    PageContext.prototype.fill = function (text) {
        console.log('Fill() of WebDriver is executed');
    };
    return PageContext;
}());
exports.PageContext = PageContext;
