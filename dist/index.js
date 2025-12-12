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
var CardinalDirections;
(function (CardinalDirections) {
    CardinalDirections[CardinalDirections["North"] = 0] = "North";
    CardinalDirections[CardinalDirections["East"] = 1] = "East";
    CardinalDirections[CardinalDirections["South"] = 2] = "South";
    CardinalDirections[CardinalDirections["West"] = 3] = "West";
})(CardinalDirections || (CardinalDirections = {}));
let direction = CardinalDirections.North;
console.log(direction);
function calculateTax(income, taxYear = 2020) {
    if (taxYear < 2020) {
        return income * 1.5;
    }
    return income * 1.2;
}
console.log(calculateTax(20000));
let users = {
    id: 1,
    name: "Mohit",
    retire: (date) => {
        console.log(date);
    }
};
users.name = "Mohit Kumar";
console.log(users);
let employee = {
    id: 1,
    name: "Mohit",
    retire: (date) => {
        console.log(date);
    }
};
console.log(employee);
function kmToMeter(distance) {
    if (typeof distance === 'number')
        return distance * 1000;
    else
        return parseInt(distance) * 1000;
}
console.log(kmToMeter(10));
console.log(kmToMeter('10'));
let textBox = {
    drag: () => { },
    resize: () => { }
};
console.log(textBox.drag());
function greet(message) {
    if (message)
        console.log(message.toLocaleUpperCase());
    else
        console.log("It's null or undefined");
}
console.log(greet("hello"));
//# sourceMappingURL=index.js.map