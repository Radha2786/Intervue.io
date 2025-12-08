for(let i=0;i<5;i++){
    setTimeout(()=>{
        console.log(i);
    }, i*1000)
}

// o/p --> 0,1,2,3,4
// in case of var---------

for(var i=0;i<5;i++){
    setTimeout(()=>{
        console.log(i);
    }, i*1000)
}

// o/p= 5,5,5,5,5