// calci using ts
import * as r from "readline-sync";
let a = +r.question("Enter a number:");
let b = +r.question("Enter a number:");
let op = r.question("Enter a op:");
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
    default:
        console.log("invalid");
        break;
}
