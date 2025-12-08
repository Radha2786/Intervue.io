
for(var i=0;i<5;i++){
    setTimeout(function (){
        console.log(i);
    },i*1000)
}
// 5 5 5 5 5 
// in case of let --> 0 1 2 3 4 

// console.log(a);   // can not access a before initialization
// let a= 10; 

console.log(b);  // undefined
var b = 20;

sum(); // functions are hoisted completely
function sum(){
    console.log("hey")
}

fun();
const fun = ()=>{
    console.log("hi from arrow function")
}