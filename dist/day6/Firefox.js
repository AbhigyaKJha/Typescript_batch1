"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Firefox = void 0;
const PageContext_1 = require("./PageContext");
class Firefox extends PageContext_1.PageContext {
    testCase1() {
        let FF = new Firefox();
        FF.click();
    }
    clear() {
        console.log('Clear() of Firefox ');
    }
    click() {
        console.log('Click() of Firefox is executed');
    }
}
exports.Firefox = Firefox;
let FF = new Firefox();
FF.click();
FF.fill('Hi');
