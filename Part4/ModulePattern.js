// Module Pattern Example
var Module = (function(){
    function privateMethod(){
        console.log("This is a private method");
    }
    function myfunc(){
        console.log("Hello");
    }
    return {
        publicMethod: function(){
            console.log("This is a public method");
        }
    }
})()
Module.publicMethod();  // This is a public method
Module.privateMethod();  // Error: Module.privateMethod is not a function
Module.myfunc();  // Error: Module.myfunc is not a function