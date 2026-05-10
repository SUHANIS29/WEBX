interface Vehicle{
    start():void;
}

class Car implements Vehicle{
    start(){
        console.log("Car started");
    }
}

let car = new Car();
car.start();