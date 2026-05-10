import * as r from "readline-sync";

let a: number = +r.question("Enter first number: ");
let b: number = +r.question("Enter second number: ");
let op: string = r.question("Enter operator: ");

switch (op) {
    case "+": console.log(a + b); break;
    case "-": console.log(a - b); break;
    case "*": console.log(a * b); break;
    case "/": console.log(a / b); break;
    default: console.log("Invalid");
}

// npm install -g typescript
// npm install readline-sync
// npm install --save-dev @types/readline-sync
// tsc pract1.ts
// node pract1.js