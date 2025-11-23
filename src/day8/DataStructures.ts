//List -> No, In typescript there is no separate class like List. Here we have array

let list: number[]=[];

list.push(10);
list.push(20);
list.push(30);
list.push(40);
list.push(50);

console.log(list.length);

for( let i=0;i<list.length;i++)
{
    console.log(list[i]);
}
list.pop();
 console.log('**************');
for( let i=0;i<list.length;i++)
{
    console.log(list[i]);
}

//Set
//Map