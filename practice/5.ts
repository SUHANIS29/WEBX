// Implement all types of function in typescript
function add1(a:number,b:number){
  return a+b;
}

//arrow
const subt=(a:number,b:number)=>a-b;

//ano
var mull=function(a:number, b:number){
  return a*b;
}

//defailt

function addi(a:number,b:number=2){
  return a+b;
}


//optional

function addit(name?:string){
console.log(name);
}

console.log(add1(2,3));
console.log(subt(2,3));
console.log(mull(2,3));
console.log(addi(2));
console.log(addit("suhani"));

