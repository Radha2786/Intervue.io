// difference between arrow function and normal function 
function print(){
    console.log(arguments);
}

print(1,2,3,4,5);

const fnPrint = ()=>{
    console.log(arguments);
}

// fnPrint(2,3,5);

// we can not have an arguments keyword inside arrow function

let user = {
    username : "roadside coder",
    rc1 : ()=>{
        console.log("subscribe to",this.username);
    },
    rc2(){
        console.log("subscribe to", this.username)
    },
}

user.rc1();  // undefined
user.rc2();  // roadside coder

// arrow function do not have their own this and arguments keyword
// arrow function here taking global scope for this and normla function taking local scope for this and arguments keyword