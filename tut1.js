//1. variable :- A variable is a container for storing data values. In javascript, you can declare a variable using var, let, or const keywords. Variable can hold different types of data, such as numbers, strings, booleans, objects, and more. Variables are essential for storing and manipulating data in a program.

// variable types declaration in js
// var, let, const
// var = variable can be re-declared and updated
// let = variable can be updated but cannot be re-declared
// const = variable cannot be updated or re-declared beacaue it is a constant value means it cannot be changed once assigned.


//Example of variable  declaration var, let, const.
console.log("Hello, world!");

// 1. var= variable can be re-declared and updated
// var a=10;
// console.log("a is :",a);
// var b=20;
// console.log("b is:",b);
// var sum=a+b;
// console.log("The sum of a and b is:",sum);

// 2. let= varialbe can be updated but cannot be re-declared
let a=30;
let b=20;
let sum=a+b;
console.log("the sum of a and b is:",sum);
console.log(`The sum of ${a} and ${b} is:${sum}`);//templete litersals

// 3. const= variable cannot be updated or re-declared
const pi=3.14;
console.log("the value of pi is:",pi);


//Global and Local variable


// Global variable: Gloable variable are accessible from anywhere in the program.
let globalvariable="I'm Globle";

function myfunction(){
   console.log(globalvariable);
}
myfunction();
console.log(globalvariable);

//Local variable: Accessible only within the function or block where defined.

function accessLocal(){
   let localvar="I'm local variable";//declared inside a function(local scope)
   console.log(localvar);// Accessible inside the function
}
accessLocal();


{
    let a=10;//block scope
    console.log(a)
}
// console.log(a);

const Student={
    Fullname:"krishna",
    Age:22,
    Course:"Computer Science"
}
console.log("student Details are:",Student["age"]=25);

//Data types in js
// primitive data types(=7)
//Number, string, boolean, null, undefined, symbol, bigint

let num1=12; //Number
let strl="Hello"; //String
let booll=true; //Boolean
let undl; //undefined
let nun=null; //null


//non-primitive data types (=3)
//Array, object, function

//Array
let arr=[12,24,43,32,54];
console.log(arr,typeof arr);

// object
let obj={name:"krishna",
    age:22
}
console.log(obj, typeof obj);

//function Scope:- Variables declared within a function are local to that function and cannot be accessed outside of it. This helps prevent naming conflicts and keeps the code organized.

function greet(){
    console.log("Hello Everyone");
    console.log(typeof greet);
}
greet();


//Block scope: Variables declared with let and const are block-scoped, meaning they are only accessible within the block (enclosed by curly braces {}) where they are defined. This helps prevent accidental variable overwriting and promotes better code organization. 

{
    let a=10;
    let b=20;
    console.log(a+b);
    console.log(a);
    console.log(b);
}



function demo(){
    let x=100;
    console.log(x);
}
demo();
console.log(x); // this will throw an error because x is a local variable and cannot be accessed outside the function.







