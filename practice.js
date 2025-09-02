// print numbers using for loop

for(let i=0; i<10;i++){
    // console.log(i);
}

//print even using while loop
let i=1;
while(i<=20){
    if(i%2==0) console.log(i);
    i++;
}

//use do..while until a user type right password
// let password = "1234"
// do{
//     // let call = prompt("Enter the password : ");
// }while(call==password);

//find factorial
let num = 10,fact=1;

for(i=1;i<=num;i++){
fact = fact*i;
};
console.log(fact);

// Use for...in and for...of to loop through an object and an Array

const person = { name: "Alice", age: 25, city: "New York" };
const colors = ["red", "green", "blue"];

console.log("Entries - " + Object.entries(person)+"\n Keys - "+Object.keys(person)+"\n Values - " + Object.values(person));
let obj = Object.entries(person);
console.log(typeof(obj));

// print *** pattern

for(i=0;i<=5;i++){
let pattern = "";
    for(j=0;j<=i;j++){
pattern = pattern+"* ";
};
console.log(pattern);
};


// IIFE Immediate Invoked Function Expression
(function() {
  console.log("IIFE called");
})(); // Output: IIFE executed

// default Parameter
const func = (a="helolo")=> {return console.log(a);}

// Rest Parameter
const rest = (...numbers)=>{return numbers.reduce((acc,curr)=>acc+curr,0)};
// console.log(rest(1,2,3,4,5,4,5,6,21,5,4,2,65,4));

// Callback Function
function fetchData(callback) {
  setTimeout(() => {
    callback("Data loaded");
  }, 1000);
}

// pure function - gives same output for same input no output variance 
const sum = (a,b)=>a+b;
// console.log(sum(1,2));

// Generator Function 
function* numberGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const generator = numberGenerator(); // Creates a Generator object

console.log(generator.next().value); // { value: 1, done: false }
console.log(generator.next().done); // { value: 2, done: false }
console.log(generator.next()); // { value: 3, done: false }
console.log(generator.next()); // { value: undefined, done: true }


