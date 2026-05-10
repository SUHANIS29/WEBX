"use strict";
class Bank {
    name = "Suhani";
    pin = 1234;
    balance = 5000;
    show() {
        console.log(this.name, this.pin, this.balance);
    }
}
class ATM extends Bank {
    display() {
        console.log(this.name); // public
        console.log(this.balance); // protected
    }
}
let b = new Bank();
console.log(b.name); // public
b.show();
