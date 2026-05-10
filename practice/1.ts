// calci using ts
import * as r from "readline-sync";
let a:number=+r.question("Enter a number:");
let b:number=+r.question("Enter a number:");
let op:string=r.question("Enter a op:");
switch(op)
{
  case"+": console.log(a+b); break;
  case"-": console.log(a-b); break;
  case"*": console.log(a*b); break;
  case"/": console.log(a/b); break;
  default:console.log("invalid"); break;
}