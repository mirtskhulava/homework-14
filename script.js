const number1 = 37;
const number2 = 15;

console.log(number1 + number2);

const number3 = 87;
const number4 = 33;

console.log(number3 - number4);

const number5 = 7;
const number6 = 24;
console.log(number5 * number6);

const number7 = 135;
const number8 = 15;
console.log(number7 / number8);

const number9 = 157;
const number10 = 9;
console.log(number9 % number10);

let age = 23;
if (age > 18) {
  console.log("თქვენ ზრდასრული ხართ");
} else if (age < 18) {
  console.log("თქვენ არასრულწლოვანი ხართ");
}

let number = 67;
if (number > 90 && number < 100) {
  console.log("A");
} else if (number > 80 && number < 89) {
  console.log("B");
} else if (number > 70 && number < 79) {
  console.log("C");
} else if (number < 70) {
  console.log("F");
}

let num1 = 3;
let num2 = 5;
let num3 = -7;
if (num1 > 0 && num2 > 0 && num3 > 0) {
  console.log("სამივე რიცხვი დადებითია");
} else {
  console.log("სამივე არ არის დადებითი");
}
if (num1 < 0 || num2 < 0 || num3 < 0) {
  console.log("ერთი მაინც უარყოფითია");
} else {
  console.log("არცერთი არ არის უარყოფითი");
}

let celsius = 31;

if (celsius < 15) {
  console.log("cold");
} else if (celsius >= 15 && celsius <= 25) {
  console.log("warm");
} else if (celsius > 25) {
  console.log("hot");
}

let fahrenheit = (celsius * 9) / 5 + 32;
console.log((20 * 9) / 5 + 68);

let name = "gvantsa";
let password = "12345";

let username = "gvantsa";
let passwordd = "123456";

if (username === name && passwordd === password) {
  console.log("შესვლა წარმატებით დასრულდა ");
} else {
  console.log("შესვლა ვერ მოხერხდა ");
}

let price = 20;
let quantity = 15;
console.log(price * quantity);
let common = 300;
if (common > 100) {
}
console.log(common - (common * 0.1));
