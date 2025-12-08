// map = map takes an array and returns a new array after applying the function to each element of the array
// filter = filter takes an array and returns a new array after applying the function to each element of the array and returning only those elements that satisfy the condition
// reduce = reduce takes an array and returns a single value after applying the function to each element of the array and accumulating the result  

const nums = [1,2,3,4,5];

// the filter takes each element of the array and applies conditional against it and pushed only those elemeents which full fill the provided criteria
const filtered = nums.filter((num, index, nums)=> num>3);
console.log(filtered); // [4,5]

const mapped = nums.map((num)=> num*2);
console.log(mapped); // [2,4,6,8,10]

const resuced = nums.reduce((acc, curr, index, arr)=>{
    return acc + curr;

},0);
console.log(resuced); // 15