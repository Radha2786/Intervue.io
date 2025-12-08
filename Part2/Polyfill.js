
const nums = [1,2,3,4,5];

Array.prototype.myMap = function(cb){
    const result = [];
    for(let i=0;i<this.length;i++){
        result.push(cb(this[i],i,this));
    }
    return result;
}


let ans = nums.map((num, i, arr)=>{
    return num*3;
})

let ans2 = nums.myMap((num, i, arr)=>{
    return num*3;
});


console.log(ans2); // [3,6,9,12,15]


// -------------------------pollyfill for filter----------------------------

Array.prototype.myFilter = function(cb){
    let ans = [];
    for(let i=0;i<this.length;i++){
        if(cb(this[i],i,this)){
            ans.push(this[i]);
        };
    }
    return ans;
}

const filtered = nums.myFilter((num, i, arr)=>{
    return num>2;
})
console.log(filtered); // [3,4,5]

// ------------------------------------Reduce Polyfill----------------------
// if initialvalue is present , it will take that for acculator else it will take first value of array as acculator and start from index 1 as current
Array.prototype.myReduce = function(cb, initialValue){
let accumulator = initialValue === undefined ? this[0] : initialValue;
let startIndex = initialValue === undefined ? 1 : 0;

for(let i=startIndex;i<this.length;i++){
    accumulator = cb(accumulator, this[i], i, this);
}
return accumulator;
}

let sum = nums.myReduce((accumulator, current, index, array)=>{
    return accumulator + current;
},1)
console.log(sum); // 15

// -------------------------------------------2nd way of creating polyfill of reduce------------------