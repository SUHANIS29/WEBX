// Implement the interface in typescript.
interface V{
suru():void;
}
class Car2 implements V{
  suru(){
    console.log("chalu");
  }
}
let car2=new Car2();
car2.suru()