//Set -> Just like Java we have Set as class here.
// It stores only unique values and it maintains the insertion order

let set:Set<number> = new Set();
set.add(10);
set.add(20);
set.add(30);
set.add(30);
set.add(30);


console.log(set);

for(let s of set)
{
    console.log(s);
}
console.log(set.has(100));

set.delete(30);


set.forEach(s => console.log(s));


