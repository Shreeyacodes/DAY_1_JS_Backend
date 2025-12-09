console.log("Hello, World!");
console.log("This is a JavaScript practice file for variables.");
name = "Shreeya";
console.log(name);
age = 12;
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
let student={name:"John", age:17};
console.log(typeof student); //object

let colors=["red", "green", "blue"];
console.log(typeof colors); //object

console.log(student.name); //accessing object property
console.log(colors[0]); //accessing array element
console.log(student["age"]); //accessing object property using bracket notation

//const has been used but the object properties can be changed the reason is
//summary: const prevents reassignment of the variable itself, but does not make the object it references immutable.
//practice:
const product={name:"Pen",rating:4 , price:10}
console.log(product);   
console.log(typeof product);


const profile={
    instaid:"shreeyajoshi_17",
    posts:25,
    followers:300,
    following:180,
    isFollow:true,
    bio:"VIT Mumbai Student | Coding Enthusiast | Traveler"
}
console.log(typeof profile["isFollow"]);

//operators in javascript
let a=10;
let b= 22;
console.log("a+b=",a+b);
//Unary operator
a++;
console.log("a after increment=",a);            
a--;           
console.log("a after decrement=",a);

//=== strict equality operator
console.log("a===b:",a===b); //false
//!== strict inequality operator
console.log("a!==b:",a!==b); //true 

//Logical operators
let isStudent=true;
let hasID=false;

console.log("isStudent && hasID:",isStudent && hasID);

//conitional (ternary) operator

if(age>=18){
    console.log("Eligible to vote");
}   
else{
    console.log("Not eligible to vote");
}

//if-else if-else ladder
let marks=85;

if(marks>=90){  
    console.log("Grade A");
}
else if(marks>=80){
    console.log("Grade B");
}
else if(marks>=70){
    console.log("Grade C");
}
else{
    console.log("Grade D");
}   

let ans = "1";

ans == "1" ? console.log("Forever") : console.log("Never");

marks = 80;
switch(marks){
    case 90:            
        console.log("Grade A");
        break;
    case 80:
        console.log("Grade B");
        break;  
    case 70:
        console.log("Grade C");
        break;
    default:
        console.log("Grade D");
}
//loops in javascript are same as other programming languages like python, java etc.

for(let i=1;i<=5;i++){
    console.log("Iteration:",i);
}           
//for-of loop 
let languages=["JavaScript", "Python", "Java", "C++"];
let count=0;
for(let lang of languages)
    {
    console.log("Language", ++count, ":", lang);
    count++;
    }
//for-of is used to iterate over iterable objects like arrays, strings, maps, sets etc.

//for-in loop is used to iterate over the properties of an object.
let car={make:"Toyota", model:"Camry", year:2020};

for(let key in car){
    console.log(key + ":", car[key]);
}   

//string methods in javascript
let message="        Hello, welcome to JavaScript programming!      ";

console.log("Message length:", message.length);
console.log("Uppercase message:", message.toUpperCase());
console.log("Lowercase message:", message.toLowerCase());
console.log("Index of 'JavaScript':", message.indexOf("JavaScript"));
console.log("Substring (7, 14):", message.substring(7, 14));
console.log("Replace 'JavaScript' with 'JS':", message.replace("JavaScript", "JS"));    
console.log("Original message remains unchanged:", message.trim());
//slice,concat,split,replace,charAt etc are some other string methods in javascript.
console.log("Trimmed message:", message.trim());    
console.log("Slice (7, 18):", message.slice(7, 18));
console.log("Concatenate with ' Enjoy coding!':", message.trim().concat(" Enjoy coding!"));
console.log("Split by space:", message.trim().split(" "));      
console.log("Character at index 5:", message.charAt(5));
console.log("Ends with 'programming!':", message.trim().endsWith("programming!"));
console.log("Starts with 'Hello':", message.trim().startsWith("Hello"));        
//array methods in javascript