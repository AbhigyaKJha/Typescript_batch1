// Map class -> It stores Key-value pairs and it does maintains the insertion order

let map:Map<number,string> = new Map();

map.set(1,'Abhigya');
map.set(2,'Rahul');
map.set(3,'Amit');
map.set(3,'Harish');


//console.log(map.get(3));

// check if key exists
//console.log(map.has(10));
//console.log(map.get(2));
//map.delete(2);
//console.log(map.get(2));


//Iterate over a map

// Iterate using keys
for(let key of map.keys())
{
    console.log('Key-> '+key+' Value-> '+map.get(key));
}


// Iterate using values

// Iterate using key and Value

// String s= 'This is Typescript'
// Tell the total occurence of each character in this string
