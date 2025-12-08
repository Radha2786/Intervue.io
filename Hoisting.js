console.log(count); // undefined
var count = 10;
console.log(count); // 10

// in the above code var count is hoisted to the top of the scope


// the declaration of this variable haas moved to the top but the assignment remains in place

// let and const are hoisted but they are hoisted in temporal dead zone 
// temporal dead zone is the time between declaration and the initialization of let and const variable 
 console.log(num); // ReferenceError: Cannot access 'num' before initialization
let num = 20;