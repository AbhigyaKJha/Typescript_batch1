import { Animals } from "./Animal";

class Dogg extends Animals{

 size:number=50;
 constructor()
 {
    super();
    console.log('Dogg class no-arg constructor');
 }

 printing()
 {
    console.log(this.size);
    console.log(super.run());
 }
 /*
    this -> Points to the current object -> Used to access Current class properties/ Methods
    super -> It points to Parent class -> Used to call parent constructor and functions and overrided functions only
 */


}

let  d= new Dogg()
d.printing();

