function characterFrequency(str) {
    let count = new Map();
    for (let char of str) {
        if (count.has(char)) {
            count.set(char, count.get(char) + 1);
        }
        else {
            count.set(char, 1);
        }
    }
    return count;
}
let stringg = 'This is Typescript session';
let resultt = characterFrequency(stringg);
console.log(resultt);
