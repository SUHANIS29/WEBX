// Normal function
function add(a: number, b: number) {
  return a + b;
}

// Arrow function
const sub = (a: number, b: number) => a - b;

// Anonymous function
let mul = function (a: number, b: number) {
  return a * b;
}

// Optional parameter
function greet(name: string, age?: number) {
  console.log(name, age);
}

// Default parameter
function power(n: number, p: number = 2) {
  return n ** p;
}

// Rest parameter
function sum(...num: number[]) {
  return num.reduce((a, b) => a + b);
}

console.log(add(2, 3));
console.log(sub(5, 2));
console.log(mul(2, 4));
greet("Suhani");
console.log(power(3));
console.log(sum(1, 2, 3));