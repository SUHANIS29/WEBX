"use strict";
// Implement the all Access Modifiers  using TypeScript
class Customer {
    name = "suhani";
    pin = 1234;
    balance = 10000;
    show() {
        console.log(this.name, this.pin, this.balance);
    }
}
class ATM2 extends Customer {
    display() {
        console.log(this.name, this.balance);
    }
}
let cus = new Customer();
console.log(cus.name);
cus.show();
let atm = new ATM2;
atm.display();
