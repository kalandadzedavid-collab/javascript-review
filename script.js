// variables
var name = "John Doe";
const age = 30;
let email = "test@gmail.com";

// განსხვავება var ით შექმნილ ცვლადსა და let ით შექმნილ ცვლადს შორის
// var ით შექმნნილოი ცვლადი შემოსაზღვრულია ფუნქციით
// let ით შექმნილი ცვლადი შემოსაზქვრულია ფიგურულლი ფრჩხილებით {}
function myFanc() {
  var test = 12;
  let surname = "giga";
}

if (true) {
  var test2 = 10;
  let location = "tbilsi";
}

console.log(test2);
// console.log(location);
// console.log(surname);
// console.log(test);

// Data Types
let str = "Hello";
console.log(typeof str);
let num = 10;
console.log(typeof num);
let isActive = true;
console.log(typeof isActive);
let isIndependentMan = false;
console.log(typeof isIndependentMan);
let nothing = null;
console.log(typeof nothing);
let nodefaind;
console.log(typeof nodefaind);

let obj = { name: "Ana" };
console.log(typeof obj);
let arr = [1, 2, 3];
console.log(typeof arr);

// operators
console.log(10 + 5);
console.log(10 - 5);
console.log(10 / 2);
console.log(10 % 3);
console.log(10 * 2);
console.log(10 ** 2);
console.log(10 < 20);
console.log(10 > 20);
console.log(10 == "10");
console.log(10 === "10");
console.log(10 >= 10);
console.log(10 <= 20);

// conditionals

let userAge = 18;

if (userAge >= 18) {
  console.log("Adult");
} else if (userAge < 18) {
  console.log("Not Adylt");
} else {
  console.log(null);
}

// Ternary
userAge >= 18 ? console.log("Adult") : console.log("Not Adult");

//short sircuting
// and
let result = true && "man";
console.log(result);

result = false && "man";
console.log(result);

// or
result = true || "man";
console.log(result);

result = false || "man";
console.log(result);

// qoalesc ??
let reviews = 20;
let reviews2 = 0;
// ?? ამოწმებს undefined / null

result = reviews && "შეფასებების რაოდენობა არის 20";
console.log(result);

result = reviews2 || "შეფასებბეის რაოდენობა არის 0";
console.log(result);

result = reviews2 ?? "შეფასებბეის რაოდენობა არის 0";
console.log(result);

// Loops

// fro loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// while loop

let j = 0;

while (j < 5) {
  console.log(j);

  j++;
}

// Functions
function myFanc1(param) {
  //   console.log("Hello " + param);
  return "Hello " + param;
}

let greeting = myFanc1("Tornike");
console.log(greeting);

// new version
const myFunc2 = (param) => {
  return "hello " + param;
};

console.log(myFunc2("ZAZA"));

// მოკლე ჩანაწერი
const myFunc3 = (param) => "hello " + param;

console.log(myFunc3("Gela"));

// ფუნცქია რომელიც დაგვუბრუნებს ორი რიცხვის ჯამს
const sum = (num1, num2) => num1 + num2;

console.log(sum(20, 30));

// Array
let names = ["დავითი", "ანი", "მარიკა", "ციალა"];

console.log(names[1]);
console.log(names[2]);
// მასივის სიგრძის აგგება
console.log(names.length);
// ბოლო ინდექსზე არსებული ელემენტის დაბეჭდვა
console.log(names[names.length - 1]);

// მასივის მეთოდები
let numbers = [7, 2, 12, 9, 4, 20, 77];
// map მეთოდი გამოიყენება მასივის ელემენტების შესაცვლელად
// და შედეგად გვიბრუნდება ახალი მასივი
let doubledNumbers = numbers.map((item) => item * 2);

console.log(doubledNumbers);

// filter მეთოდი გამოიყენება მასივში არესბული ელემენტების გასაფილტრად
// გვიბრუნებს ახალ მასივს
let filteredNumbers = numbers.filter((item) => item > 10);

console.log(filteredNumbers);

// forEach გამოყენება მასივზე ციკლით გადასავლელად
// არ გვიბრუნებს არაფერს
numbers.forEach((item) => console.log(item));

// for of loop
for (item of numbers) {
  console.log(item);
}

// find method
let users = [
  { name: "John", age: 30 },
  { name: "Jane", age: 25 },
  { name: "Bob", age: 35 },
];

let choosen = users.find((user) => user.name === "Bob");

console.log(choosen);

// objects
let user = {
  fName: "Giga",
  age: 29,
  gmail: "giga@itevt.ge",
  parents: {
    mother: "Elene",
    father: "Ushangi",
  },
  run: function () {
    return "Run giga run !!!";
  },
};

console.log(user.name);
console.log(user["name"]);
console.log(user.parents.mother);
console.log(user.parents?.father);

console.log(user.run());

// destruction
let { gmail, fName } = user;
console.log(fName);
console.log(gmail);
//                          restoperator
let [firstNum, secondNum, ...otherNumbers] = numbers;
console.log(firstNum);
console.log(secondNum);
console.log(otherNumbers);

let car = {
  brand: "BMW",
  speed: 220,
};

let myCar = car;

console.log(car);
console.log(myCar);

myCar.brand = "Lexus";
console.log(myCar);
console.log(car);

let num1 = 5;
let myNam = num1;

console.log(num1);
console.log(myNam);

myNam = 10;
console.log(myNam);
console.log(num1);

//  ობიექტის კლონირება spred ოპერატორით
let { ...myNewCar } = car;

console.log(myNewCar);
console.log(car);

myNewCar.brand = "Lamborgini";
console.log(myNewCar);
console.log(car);

// მასივის კლონირების მაგალითი
let array = [1, 2, 3];

let [...newArr] = array;

newArr[0] = 5;

console.log(newArr);
console.log(arr);

// document object model

// get element by id
const title = document.getElementById("title");
console.log(title);

const text = document.querySelector(".text");
console.log(text);

const paras = document.querySelectorAll(".text");
console.log(paras);

document.querySelector(".box").innerHTML = `

    <p> new content </p>
    <h1 style="color: red"> this is h1 </h1>
`;

const image = document.querySelector(".image");
image.setAttribute(
  "src",
  "https://img.freepik.com/free-photo/lavender-field-sunset-near-valensole_268835-3910.jpg?semt=ais_rp_50_assets&w=740&q=80"
);

const alt = image.getAttribute("alt");
console.log(alt);

title.style.backgroundColor = "yellow";
title.style.color = "red";

text.classList.add("class1");
text.classList.add("class2");

text.classList.remove("class2");

text.classList.toggle("class3");

text.setAttribute("class", "class3");

const aTag = document.createElement("a");

aTag.textContent = "click me";
aTag.setAttribute("href", "https://www.youtube.com/");
aTag.setAttribute("target", "_blank");
aTag.style.color = "orange";
aTag.style.display = "block";

// document.body.appendChild(aTag)
document.body.prepend(aTag);

image.insertAdjacentElement("beforebegin", aTag);

const unwanted = document.querySelector(".unwanted-p");
unwanted.remove();

const ul = document.querySelector("ul");
const children = ul.children;

const firstChild = ul.firstElementChild;
const lastChild = ul.lastElementChild;

const secondChild = children[1];

const secondLastChild = lastChild.previousElementSibling;

const btn = document.querySelector("#bg-changer");

btn.addEventListener("click", () => {
  let ran = Math.floor(Math.random() * collors.length - 1);
  document.body.style.backgroundColor = collors[ran];

  //   Object.assign(document.body.style, {
  //     backgroundColor: randomColor(),
  //     transition: "1s",
  //   });
});

function randomColor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

setInterval(() => {
  text.textContent = Math.random() * 10000000000;
}, 0.0000000000000001);

let collors = [
  "#F44336", // Red
  "#E91E63", // Pink
  "#9C27B0", // Purple
  "#673AB7", // Deep Purple
  "#3F51B5", // Indigo
  "#2196F3", // Blue
  "#03A9F4", // Light Blue
  "#00BCD4", // Cyan
  "#009688", // Teal
  "#4CAF50", // Green
  "#8BC34A", // Light Green
  "#CDDC39", // Lime
  "#FFEB3B", // Yellow
  "#FFC107", // Amber
  "#FF9800", // Orange
  "#FF5722", // Deep Orange
  "#795548", // Brown
  "#9E9E9E", // Grey
  "#607D8B", // Blue Grey
  "#000000", // Black
];

let arrayNum = [];

for (let i = 1; i < 201; i++) {
  arrayNum.push(i);
}

console.log(arrayNum);

const arryy = Array.from({length: 200}, (_, i) => i + 1).filter((num) => num % 2 === 0)

console.log(arryy)