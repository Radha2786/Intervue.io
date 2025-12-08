// the ability of a function to access variables and functions which are lexically out of its scope are closures

// A closure is a function that remembers the variables from its outer scope even after the outer function has returned.
function outer() {
  let count = 0;

  return function inner() {
    count++;
    console.log(count);
  };
}

const fn = outer();
fn(); // 1
fn(); // 2

// ➡ Even though outer() has finished executing,
// ➡ The inner() function still remembers count.

// Closures are used for------->

// Data hiding
// Private variables
// Function factories
// Callbacks
// Event handlers
// ⭐ In short:
// Closure = Function remembers outer variables even after scope is gone.

// 🧠 Easier way to remember-------->

// Hoisting happens before code runs
// (It rearranges declarations)

// Closure happens while code runs
// (It preserves variables)

// --------------- OUTPUT QUESTIONS --------------
console.log("------- OUTPUT QUESTIONS -------");
// Ques 4 Block scope and setTimeout
function a(){
    for(var i=0;i<3;i++){
        setTimeout(()=>{
        console.log(i);  // what is logged?
        }, i*1000);
}
}

// a();
// Answer: 3,3,3
// Explanation: var is function scoped so there is only one i variable shared by all iterations of the loop. By the time the setTimeout callbacks execute, the loop has completed and i has the value 3.

// What if interviewer asks that we only want 0,1,2 as output how can we achieve that
// Solution 1: Using let instead of var
function b(){
    for(let i=0;i<3;i++){
        setTimeout(()=>{
        console.log(i);  // what is logged?
        }, i*1000);
}
}
// b();
// Answer: 0,1,2
// Explanation: let is block scoped, so each iteration of the loop gets its own separate i variable. The setTimeout callbacks each close over their own i, resulting in the expected output.

// Solution 2: Using IIFE
console.log("Using IIFE");
function c(){
    for(var i=0;i<3;i++){
        ((i)=>{
            setTimeout(()=>{
                console.log(i);  // what is logged?
            }, i*1000);
        })(i);
    }
}
c();
// Answer: 0,1,2
// Explanation: The IIFE creates a new scope for each iteration of the loop, capturing the current value of i. The setTimeout callbacks close over these captured values, resulting in the expected output.
 
// Solution 3 : Using closure 
console.log("Using Closure");
function d(){
    for(var i=0;i<3;i++){
        return function inner(i){
            setTimeout(()=>{
                console.log(i);  // what is logged?
            }, i*1000);
        }
    }
}
d();
// it's gonna create whole different memory space for this function for each iteration and it's going to remember the value of i for that particular iteration
// Answer: 0,1,2
// Explanation: Each call to inner(i) creates a new scope that captures the current value of i. The setTimeout callbacks close over these captured values, resulting in the expected output.