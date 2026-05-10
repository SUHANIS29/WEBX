// Implement the all Access Modifiers  using TypeScript
class Customer{
  public name:string= "suhani";
  private pin:number= 1234;
  protected balance:number=10000;
  show(){
    console.log(this.name,this.pin,this.balance);
  }
}
class ATM2 extends Customer{
display(){
  console.log(this.name, this.balance);
}
}
let cus=new Customer();
console.log(cus.name)
cus.show()
let atm=new ATM2 
atm.display()
