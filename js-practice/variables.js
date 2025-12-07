console.log("Hello, World!");
console.log("This is a JavaScript practice file for variables.");
name = "Shreeya";
console.log(name);
age = 21;
console.log(age);
//the above code will give an error because variables need to be declared using var, let, or const before they are used.

let city = "New York";
console.log(city);//you can use let to declare a variable that can be reassigned later.

city = "Los Angeles";
city = "Chicago";

const country = "USA";
console.log(country);//you can use const to declare a variable that cannot be reassigned later.

let fruit;
console.log(fruit);//this will print undefined because the variable fruit has been declared but not assigned a value yet.

fruit = "Apple";
console.log(fruit);//now the variable fruit has been assigned a value and will print "Apple".

//vriables declared with var have function scope and can be redeclared and updated.
var pet = "Dog";
console.log(pet);           // prints "Dog
//DATA TYPES IN JAVASCRIPT

let x=100;
console.log(typeof x); //number

//non-primitive data types
let student={name:"John", age:22};
console.log(typeof student); //object

let colors=["red", "green", "blue"];
console.log(typeof colors); //object

console.log(student.name); //accessing object property
console.log(colors[0]); //accessing array element
console.log(student["age"]); //accessing object property using bracket notation

//const has been used but the object properties can be changed the reason is
//summary: const prevents reassignment of the variable itself, but does not make the object it references immutable.