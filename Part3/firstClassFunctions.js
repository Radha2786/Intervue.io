// In a language where functions are treated as variables, they are first-class functions.

// This means functions can be:
// Stored in variables or data structures
// Passed as arguments to other functions
// Returned from other functions
// Basically, you can treat a function just like any other value (number, string, object).
 function square(val){
    return val*val;
 }

 function display(fn){
    console.log("the suare is", fn(5));
 }

 display(square)