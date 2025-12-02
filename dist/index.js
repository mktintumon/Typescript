"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("First ts code");
let age = 20;
if (age < 50) {
    age += 10;
    console.log(age);
}
let sales = 123_456_789;
let course = 'Typescript';
let is_published = true;
let level;
level = 1;
level = "mohit";
console.log(sales);
console.log(course);
console.log(is_published);
console.log(level);
function render(document) {
    console.log(document);
}
render("hello there!!!");
let arr = [1, 2, 3, 4, 5];
arr.forEach(n => n.toExponential());
console.log(arr);
let user = [1, "mohit"];
user[1] = user[1].toUpperCase();
console.log(user);
//# sourceMappingURL=index.js.map