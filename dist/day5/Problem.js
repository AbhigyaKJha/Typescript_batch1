let array = [1, 4, 7, 2, 18, 9];
//Find the Second largest element from this array
//Approach:1 -> Sort the array , return the last element -> TC O(nlogn)
//Condition: Do not sort the array
let max = array[0];
for (let i = 1; i < array.length; i++) {
    if (array[i] > max) {
        max = array[i];
    }
}
console.log(max);
// Problem 2:- Print 1 to N without using loop
// print 1-10
// Problem 2:- Print N to 1 without using loop
