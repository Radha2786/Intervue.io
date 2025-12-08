function test(){
    var a = "hello";
    let b = "yo i am from let";
    if(true){
        let a = "hi";
        var b = "yo i am from var";  // can not redeclare block scoped variable b
        console.log(a);
        console.log(b);
    }
}

test();

// here let is shadowing var 

// 2nd difference ----------
// let and const can be redeclared in the same scope while var can be re-declared in the same scope 