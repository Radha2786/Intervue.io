// spread operator and rest operator

// spread operator is used to expand an iterable into individual elements
// rest operator is used to collect multiple elements and condense them into a single element
const fn = (x,y,z,...nums)=>{               // rest operator
    console.log(x,y,z,nums);
}

fn(1,2,3,4,5,6);   // spread operator