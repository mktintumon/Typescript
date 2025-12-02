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








