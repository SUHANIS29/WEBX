// inheritence
class animal {
  eat(){
    console.log("animal is eating");
  }
}
class dog extends animal{
  bark(){
    console.log("barking");
  }
}
interface pet{
  sleep():void;
}
class puppy extends animal implements pet
{
  sleep(){
    console.log("sleeping");
  }
}

let s = new dog();
let q = new puppy();
s.bark();
q.sleep();
s.eat();