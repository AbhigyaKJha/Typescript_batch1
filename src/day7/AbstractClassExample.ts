abstract class Animal
{
    abstract sound();
    show()
    {

    }
}

class Dog extends Animal
{
     sound() {
        console.log('Woof Woof');
    }
}

class Cat extends Animal
{
    sound() {
        console.log('Meow meow');
    }
    
}

class Horse extends Animal
{
    sound() {
        console.log('Neigh Neigh');
    }
    
}

class BullDog extends Dog
{
    sound() {
        throw new Error("Method not implemented.");
    }

}

let cat= new Cat();
cat.sound();

//let animal = new Animal(); -> Not allowed to create object of an Abstract class


/*
1. Constructor
2. this 
3. super
4. interface
5. Encapsulation

*/

