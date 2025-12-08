let arr = [1,2,3,4];
let newarr = arr.map((num, i, arr)=>{
    return num*2;
})
console.log(newarr);

// ---------Polyfill-------------

Array.prototype.myMap = function(cb){
let newArr=[];
for(let i=0;i<this.length;i++){
    newArr.push(cb(this[i],i,this));
}
return newArr;
}

let newArr2 = arr.myMap((num, i, arr)=>{
    return num*3;
})
console.log(newArr2);

Array.prototype.myFilter = function(cb){
    let newArr =[];
    for(let i=0;i<this.length;i++){
        if(cb(this[i], i, this)){
            newArr.push(this[i]);
        }
    }
    return newArr;
}

let newArr3 = arr.myFilter((num, i , arr)=>{
    return num >=3;
})
console.log(newArr3);

Array.prototype.myReduce = function(cb, initialValue){
    let accumulator = initialValue;
    for(let i=0;i<this.length;i++){
        accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i];
    }
    return accumulator;
}

let ans = arr.myReduce((acc, curr, i,arr)=>{
    return acc + curr;
})

console.log(ans);


students.filter((stu)=>{
    return stu.marks>50;
})

let arr = students.map((stu)=>{
    return stu.name;
}).filter((stu)=>{
    stu.marks>50;
})

students.filter((stu)=>{
    return stu.marks < 60
}).reduce((accumulator, current)=>{
    return 
})