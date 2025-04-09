//1.refactoring the function into one line
const printName=(Name)=> "HI "+Name;
console.log(printName("vamsi"));

//2.using template literals
const printBill =(Name,bill) => `Hi ${Name} ,please pay: ${bill}`;
console.log(printBill("vamsi",200));

//3.destructuring the object properties

const person={
    Name:"Noam Chomsky",
    age:92
}
const{Name,age}=person;  //person.Name=Name & person.age=age...
console.log(Name);
console.log(age);

