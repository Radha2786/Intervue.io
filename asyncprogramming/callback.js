
// function greet(callback){
//     console.log("Hello");
//     callback();
// }

// greet(function(){
//     console.log("Callback function executed!");
// })

// // ----------------callback hell ------------------

// function getData(dataId, getNextData){
//     setTimeout(()=>{
//         console.log("Data fetched for id: "+dataId);
//         if( getNextData ){
//             getNextData();
//         }
        
//     },2000);

// }

// getData(1, ()=>{
//     getData(2,()=>{
//         getData(3);
//     });
// });
// // getData(2);

// -------------------------Promise--------------------------

// function getData(dataid){
//     return new Promise((resolve, reject)=>{

//     })
// }


// const getPromise = ()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("Promise resolved");
//         // resolve("200");
//         reject("404");
//     })
// }

// getPromise().then((res)=>{
//     console.log("Response: "+res);
// }).catch((err)=>{
//     console.log("Error: "+err);
// })


// --------------------Promise chaining-------------------

function asyncFunc1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Async Function 1");
            resolve(1);
        })
    })
}

function asyncFunc2(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Async Function 2");
            resolve(2);
        })
    })
}

function asyncFunc3(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("Async Function 3");
            resolve(3);
        })
    })
}

// asyncFunc1().then((res)=>{
//     console.log("Result from func1: "+res);
// }).then(asyncFunc2).then((res)=>{
//     console.log("Result from func2: "+res);
// }).then(asyncFunc3).then((res)=>{
//     console.log("from 3rd", res);
// })

// -----------------Async Await -----------------

async function GetdataFromapi(id){
    await new Promise((res,rej)=>{
        setTimeout(()=>{
        console.log("data fetched", id);
        res("200");
    },2000)
    }) 
}

// GetdataFromapi();
async function GetAllData(){
     await GetdataFromapi(1);
     await GetdataFromapi(2);
}

GetAllData();

console.log("haha i am running first")