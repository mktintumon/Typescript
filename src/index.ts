// getting started
console.log("First ts code");

let age : number = 20;
if(age < 50){
    age += 10;
    console.log(age);
}



// any - types
let sales : number = 123_456_789;  // we seperate large num using _ for better view
let course : string = 'Typescript';
let is_published : boolean = true;

let level; // not initialized so it will refer "any" type
level = 1
level = "mohit"

console.log(sales);
console.log(course);
console.log(is_published);
console.log(level);

function render(document: any){
    console.log(document);
}

render("hello there!!!")


// array
let arr : number[] = [1,2,3,4,5]
arr.forEach(n => n.toExponential())
console.log(arr);


// tuples
let user : [number, string] = [1, "mohit"]
user[1] = user[1].toUpperCase();
console.log(user);


// enums
/*
const Enums: Declaring an enum with the const keyword (const enum) tells the TypeScript compiler 
             to completely remove the enum object at compile time and inline the actual values 
             wherever they are used. This is an optimization for performance but removes runtime 
             features like iteration and reverse mapping. 

             means -> without using const before enum then in js code it will create complex codes
*/
const enum CardinalDirections {
  North, // 0
  East,  // 1
  South, // 2
  West   // 3
}
let direction: CardinalDirections = CardinalDirections.North; // direction is 0

console.log(direction)



// functions 
/* it will automatically detect the return type and return 
   -> so we must specify return type and use ("noImplicitReturns": true)
   -> if nothing is returned it will consider it as undefined type

   ->also it will not show if parameter is used or not....so use ("noUnusedParameters": true,)

   -> if some parameter is option we can use as arg? 
      -> but we have use ( arg || default_value) in the logic
      -> else we can use optional args as below code
*/
function calculateTax(income : number, taxYear = 2020) : number{
   if(taxYear < 2020 ){
     return income*1.5;
   }

   return income*1.2;
}

console.log(calculateTax(20000)); // no taxYear arg is passed as it is optional



// Objects
let users : {
    readonly id : number, // not modifiable
    name : string,
    retire : (date : Date) => void
} = {
    id : 1, 
    name: "Mohit", 
    retire : (date : Date) => {
        console.log(date);  
    }
}

users.name = "Mohit Kumar";
console.log(users);

// As the above code is messy and repeatable , we refactor it
// TYPE ALIAS
type Employee = {
    readonly id : number, // not modifiable
    name : string,
    retire : (date : Date) => void
}

// now we can use type Employee in multiple places
let employee : Employee = {
    id : 1, 
    name: "Mohit", 
    retire : (date : Date) => {
        console.log(date);  
    }
}

console.log(employee);



// Union Types
function kmToMeter(distance : number | string) : number{
    // NARROWING
    if(typeof distance === 'number') return distance * 1000;
    else return parseInt(distance) * 1000 
}

console.log(kmToMeter(10)); // as number
console.log(kmToMeter('10')); // as string



// Intersection Types
type Dragable ={
    drag : () => void;
}

type Resizable ={
    resize : () => void;
}

type UiWidget = Dragable & Resizable;  // intersection

// as we use UiWidget which is intersection type then we have to declare all methods from both
let textBox : UiWidget = {
    drag : () => {},
    resize : () => {}
}

console.log(textBox.drag());



// Undefined and Null
function greet(message : string | null | undefined){
    if(message) 
        console.log(message.toLocaleUpperCase()); 
    else 
        console.log("It's null or undefined");
      
}

console.log(greet("hello"));
//console.log(greet(undefined));
//console.log(greet(null));














