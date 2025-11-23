


function characterFrequency(str:string)
{

        let count= new Map<string,number>();

        for(let char of str)
        {
            if(count.has(char))
            {
                count.set(char, count.get(char)+1);
            }
            else{
                count.set(char, 1);
            }
        }
        return count;

}


let stringg:string ='This is Typescript session';
let resultt=characterFrequency(stringg);
console.log(resultt);