// var is functional scope while let and const are block scope

{
    let a = 10;
    var b = 20;
}

// console.log(b); // 20
// b = 30;
// console.log(b); // 30
// console.log(a); // ReferenceError: a is not defined

// Variable shadowing 
function test(){
    let a = "hello";

    if(true){
        let a = "hi";
        // console.log(a)
    }

    // console.log(a);
}

// test(); // hi hello

// Illegal Shadowing 
// if we try to shadow var Variable by using let, it will gonna work absolutely fine 
// but when we try to shadow let variable using var it's gonna throw an error

function Test(){
    var a = "Hello";
    let b = "bye";
    if(true){
        let a ="hi";
        // var b = "goodbye";
        console.log(a); // hi
        console.log(b); // SyntaxError: Identifier 'b' has already been declared
    }
}

// console.log(a); // Hello
console.log("b is", b); // ReferenceError: b is not defined

Test();






// -------------------------Declarations------------------
// we can re-declare a variable using var but we can't re-declare a variable using let and const

var a = 10;
var a = 20; // re-declaration is allowed
console.log(a); // 20


// we can do this 👇 bcz this comes under shadowing
let abc;

{
    let abc;
}
console.log("abc is",abc); // undefined


// --------------------------Declaration without initialization------------------
var d;
console.log(d); // undefined

let e;
console.log(e); // undefined

// we need to initialize const variable at the time of declaration
