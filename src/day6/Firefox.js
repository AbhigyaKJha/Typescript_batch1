"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Firefox = void 0;
var PageContext_1 = require("./PageContext");
var Firefox = /** @class */ (function (_super) {
    __extends(Firefox, _super);
    function Firefox() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Firefox.prototype.testCase1 = function () {
        var FF = new Firefox();
        FF.click();
    };
    Firefox.prototype.clear = function () {
        console.log('Clear() of Firefox ');
    };
    Firefox.prototype.click = function () {
        console.log('Click() of Firefox is executed');
    };
    return Firefox;
}(PageContext_1.PageContext));
exports.Firefox = Firefox;
var FF = new Firefox();
FF.click();
FF.fill('Hi');
