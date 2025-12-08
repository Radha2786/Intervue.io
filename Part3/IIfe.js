// iife=immediately invoked functions 

// normally we do like this 
//  function add(val1,val2){
//     console.log(val1+val2);
//  }
//  add(2,3);

// so instead of doing the code above 
// we will do like this 

(function add(val1,val2){
    console.log(val1+val2);
})(5,7);

// output based question 

(function(x){
    return (function(y){
        console.log(x);
    })(2)
})(1);

// this will give 1 because of closure

// another example      
(function sub(v1, v2){
    console.log(v1-v2);
})(4,2);

