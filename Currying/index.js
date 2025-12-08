// Currying in JavaScript is a functional programming technique where a
// function that takes multiple arguments is transformed into a sequence of functions that each take one argument at a time.

// function add(a,b,c){
//     return a+b+c;
// }

// add(2,3,4); // 9

// Curried version of the add function

// function add(a){
//     return function(b){
//         return function(c){
//             return a+b+c;
//         }
//     }
// }

const add = (a)=> (b) => (c)=> a+b+c;  // using arrow function 

console.log(add(2)(2)(4)); // 8

// Currying is useful in scenarios where you want to create specialized functions by pre-filling some of the arguments of a more general function. 
// It allows for partial application of functions, making it easier to create reusable and modular code.