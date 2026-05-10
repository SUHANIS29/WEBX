"use strict";
// inheritence
class animal {
    eat() {
        console.log("animal is eating");
    }
}
class dog extends animal {
    bark() {
        console.log("barking");
    }
}
class puppy extends animal {
    sleep() {
        console.log("sleeping");
    }
}
let s = new dog();
let q = new puppy();
s.bark();
q.sleep();
s.eat();
