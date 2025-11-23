let array1 = [-1, -4, -3, -2];
//Find the Second largest element from this array without sorting
let largest = Number.MIN_SAFE_INTEGER;
let secondLargest = Number.MIN_SAFE_INTEGER;
for (let i = 0; i < array1.length; i++) {
    if (array1[i] > largest) {
        secondLargest = largest; //SL=4
        largest = array1[i]; //L=18
    }
    else if (array1[i] > secondLargest && array1[i] < largest) {
        secondLargest = array1[i]; //Sl=18
    }
}
console.log('Second Largest', secondLargest);
