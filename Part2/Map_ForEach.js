// difference between map and for each is that map returns a new array after applying the callback function to each element of the array whereas for each does not return anything it just iterates over the array and applies the callback function to each element of the array
// for each can modify the original array but map does not modify the original array it returns a new array
const numbers = [1,2,3,4,5];

const doubled = numbers.map((num)=>{
    return num * 2;
});
console.log(doubled); // [2,4,6,8,10]

const foreachresult = numbers.forEach((num,i)=>{
    numbers[i]= num * 2;
})

console.log(foreachresult); // undefined
console.log(numbers); // [1,2,3,4,5]

// map is chainable but for each is not chainable
const chained = numbers.map((num)=> num * 2).map((num)=> num + 1);
console.log(chained); // [3,5,7,9,11]


// ------------------Interview Questions---------------

let students = [
    {name:"Alice", rollnumber:21, marks:50},
    {name:"Radha", rollnumber:31, marks:90},
    {name:"Aisha", rollnumber:41, marks:100},
]

let names =[];
students.forEach((student, i)=>{
    names.push(student.name.toUpperCase());
})
// console.log(names); // ['ALICE', 'RADHA', 'AISHA']
let names2 = students.map((student)=> student.name.toUpperCase());
// console.log(names2);

const filteredstudents=students.filter((student)=>{
    return student.marks>80       
}).map((student)=>{
    return student.name;
})
console.log(filteredstudents);

let ans=students.reduce((accumulator, current, index, arr)=>{
    return accumulator + current.marks;

}, 0 )
console.log(ans);

let stud=students.filter((student)=>{
    return student.marks<60;
}).map((student)=>{
    return student.marks+20;
}).filter((marks)=>{
    return marks>60;
})
console.log(stud);
