import * as readline from "readline-sync";
let a = +readline.question("Enter first number: ");
let b = +readline.question("Enter second number: ");
let op = readline.question("Enter operator: ");
switch (op) {
    case "+":
        console.log(a + b);
        break;
    case "-":
        console.log(a - b);
        break;
    case "*":
        console.log(a * b);
        break;
    case "/":
        console.log(a / b);
        break;
    default: console.log("Invalid");
}

// npm install -g typescript
// npm install readline-sync
// npm install --save-dev @types/readline-sync
// tsc pract1.ts
// node pract1.js