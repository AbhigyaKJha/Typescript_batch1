function add1(a, b, c) {
    if (c) {
        return a + b + c;
    }
    return a + b;
}
console.log(add1(10, 20));
console.log(add1('A', 'B'));
console.log(add1(10, 20, 30));
