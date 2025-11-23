"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Firefox_1 = require("./Firefox");
class ChildOfFirefox extends Firefox_1.Firefox {
    testCase1() {
        let child = new ChildOfFirefox();
        child.clear();
    }
}
