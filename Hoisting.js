console.log(count);
var count = 10;
console.log(count); // undefined

// the declaration of this variable haas moved to the top but the assignment remains in place

// let and const are hoisted but they are hoisted in temporal dead zone 
// temporal dead zone is the time between declaration and the initialization of let and const variable 
 console.log(num); // ReferenceError: Cannot access 'num' before initialization
let num = 20;