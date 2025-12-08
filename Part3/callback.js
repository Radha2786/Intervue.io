// a callback function is a function that is passed as an argument to another function  and which is then invoked inside the outer function to complete some kind of routine or action

// 1.difference between arrow function and normal function is that arrow function does not have its own this keyword it takes this value from its surrounding lexical context 
// 2. Implicit return keyword
const add = (a,b)=> a+b;  // implicit return

// const add = (a,b)=>{
//     return a+b;   // explicit return
// }
console.log(add(2,3));

// argument object is not present in arrow function

const arr = ()=>{
    console.log(arguments);
}
// arr(1,2,3);  // ReferenceError: arguments is not defined

function print(){
    console.log(arguments);
}
print(1,2,3);  // [1,2,3]