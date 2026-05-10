class Animal{
    eat(){ console.log("Animal eating"); }
}

// Single inheritance
class Dog extends Animal{
    bark(){ console.log("Dog barking"); }
}

// Multiple inheritance
interface Pet{
    play():void;
}

// Multilevel + Hybrid
class Puppy extends Dog implements Pet{
    play(){ console.log("Playing"); }
}


let d = new Dog();
let p = new Puppy();


d.eat();    // Single
p.eat();    // Multilevel
p.play();               // Multiple + Hybrid
