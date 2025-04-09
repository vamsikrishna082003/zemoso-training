//1.Write a program to demonstrate how a function can be passed as a parameter to another function.
function myfunc(val) {
    val();  
    console.log("Vamsikrishna");
}

function callback() {
    console.log("Hello, Vamsikrishna!");
}

myfunc(callback);

//2.An arrow function takes two arguments firstName and lastName and 
// returns a 2 letter string that represents the first letter of both the arguments.
//  For the arguments Roger and Waters, the function returns ‘RW’. 
const getInitials = (firstName, lastName) => firstName[0] + lastName[0];

console.log(getInitials("Roger", "Waters")); // Output: RW