class Bank{
    public name:string = "Suhani";
    private pin:number = 1234;
    protected balance:number = 5000;

    show(){
        console.log(this.name, this.pin, this.balance);
    }
}

class ATM extends Bank{
    display(){
        console.log(this.name);      // public
        console.log(this.balance);   // protected
    }
}

let b = new Bank();

console.log(b.name);   // public
b.show();