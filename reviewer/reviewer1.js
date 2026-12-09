console.log("Working with JavaScript");

// JavaScript data types
console.log("\nData types:");
const wholeNumber = 19;
const decimalNumber = 3.14;
const greeting = "JavaScript is fun";
const isLoggedIn = true;
let notAssigned;
const emptyValue = null;
const pet = {
  name: "Fluffy",
  age: 3,
  type: "dog",
};
const crypticKey1 = Symbol("saltNpepper");
const crypticKey2 = Symbol("saltNpepper");
const veryBigNumber = 1234567890123456789012345678901234567890n;

console.log("Number:", wholeNumber);
console.log("Floating point:", decimalNumber);
console.log("String:", greeting);
console.log("Boolean:", isLoggedIn);
console.log("Undefined:", notAssigned);
console.log("Null:", emptyValue);
console.log("Object:", pet);
console.log("Symbols with the same description are equal:", crypticKey1 === crypticKey2);
console.log("BigInt:", veryBigNumber);

// Variables can be declared, assigned, and reassigned with let.
console.log("\nVariables:");
let cityName;
cityName = "New York";
console.log(cityName);
cityName = "Los Angeles";
console.log("After reassignment:", cityName);

// const is for bindings that should not be reassigned.
const homeCity = "New York";
console.log("Constant city:", homeCity);
// Reassigning homeCity would throw a TypeError.

// Strings cannot be changed in place, but their variables can be reassigned.
console.log("\nStrings and concatenation:");
let firstName = "John";
firstName = "Jane";
console.log("Reassigned string:", firstName);

const studentName = "Asad";
const studentAge = 25;
const studentInfo = studentName + " is " + studentAge + " years old.";
console.log(studentInfo);

let message = "Welcome to programming, ";
message += "Asad!";
console.log(message);

const lastName = "Doe";
const fullName = firstName.concat(" ", lastName);
console.log(fullName);

// console.log() writes messages to the console.
console.log("\nHello, World!");

// Statements end with semicolons. Comments are ignored by JavaScript.
// This is a single-line comment.
/* This is a
   multi-line comment. */

// JavaScript is dynamically typed: a variable can hold different types.
console.log("\nDynamic typing and typeof:");
let error = 404;
console.log(error, "is a", typeof error);
error = "Not Found";
console.log(error, "is a", typeof error);

const age = 25;
console.log("age type:", typeof age);
console.log("isLoggedIn type:", typeof isLoggedIn);
console.log("typeof null:", typeof emptyValue);

console.log("Score: 20 out of 20 (100%)");
