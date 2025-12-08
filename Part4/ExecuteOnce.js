function once(func, context){
    let ran;

    return function(){
        if(func){
            ran = func.apply(context || this, arguments);
            func = null
        }

        return ran;
    };
}

const hello = once(()=> console.log("Hello World"));
hello();  // Hello World
hello();  // nothing
hello();  // nothing