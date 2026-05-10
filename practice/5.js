"use strict";
// Implement all types of function in typescript
function add1(a, b) {
    return a + b;
}
//arrow
const subt = (a, b) => a - b;
//ano
var mull = function (a, b) {
    return a * b;
};
//defailt
function addi(a, b = 2) {
    return a + b;
}
//optional
function addit(name) {
    console.log(name);
}
console.log(add1(2, 3));
console.log(subt(2, 3));
console.log(mull(2, 3));
console.log(addi(2));
console.log(addit("suhani"));
