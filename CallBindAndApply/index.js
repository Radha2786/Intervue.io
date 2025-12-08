let printFullName = function(hometwoen, state){
    console.log(this.firstName + " " + this.lastName + " from " + hometwoen + ", " + state);
}

let name2 = {
    firstName: "John",
    lastName: "Doe"
}

printFullName.call(name2, "New York", "USA"); // using call method

let name3 = {
    firstName: "Mary",
    lastName: "Doe"
}

printFullName.call(name3, "Los Angeles", "USA"); // using call method  here first argumnent working as a refernce for this keyword

printFullName.apply(name3, ["India", "Delhi"]); // using apply method here first argumnent working as a refernce for this keyword and second argument is an array of arguments

let printFullNameBound = printFullName.bind(name3, "India", "Delhi"); // using bind method here first argumnent working as a refernce for this keyword 
// bind method returns a new function which can be invoked later

printFullNameBound(); // invoking the new function created by bind method