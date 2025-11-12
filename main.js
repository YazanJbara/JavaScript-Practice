'use strict';

// ? : General from TOD and Javascript.info website

// TODO : let’s consider a sumOfTripledEvens function. It will:

// Take in an array.
// For every even number, it will triple it.
// Then it will sum all those even numbers.

// const sumOfTripledEvens = (array) => {
//   let sum = 0
// loop throgh array at the position of the index
//   for (let i = 0 ; i<array.length ; i++)
//     if (array[i] % 2 == 0) {
//       const triple = array[i] * 3;
//       sum += triple
//     }
//     return sum;
// }

// console.log(sumOfTripledEvens([2,4,2,1]))

/*
TODO :
object assignment 
Create an empty object user.
Add the property name with the value John.
Add the property surname with the value Smith.
Change the value of the name to Pete.
Remove the property name from the object.
*/

// const user = {};
// user.name = "John"
// user.surname = "Smith"
// user.name = "Pete"
// delete user.name
// console.log("name" in user)
// console.log(user)

//TODO : Write the function isEmpty(obj) which returns true if the object has no properties, false otherwise.

// const object = {};
// ! using for in
// const isEmpty = (obj) => {
//  for (let key in obj) {
//   return false;
//  }
//  return true
// };

// console.log(isEmpty(object)); // false

// object["name"] = "john"
// console.log(isEmpty(object)); // true

// Todo : We have an object storing salaries of our team :
/*
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}
Write the code to sum all salaries and store in the variable sum. Should be 390 in the example above.

If salaries is empty, then the result must be 0.
*/

// let salaries = {
//   John: 100,
//   Ann: 160,
//   Pete: 130,
// };

// let sum = 0;
// for (let key in salaries) {
//   sum += salaries[key];
// }

// console.log(sum);

// TODO :Create a function multiplyNumeric(obj) that multiplies all numeric property values of obj by 2.
/*
For instance:

before the call
let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

multiplyNumeric(menu);

after the call
menu = {
  width: 400,
  height: 600,
  title: "My menu"
};
*/

// const menu = {
//   width: 200,
//   height: 300,
//   title: 'My menu',
// };

// function multiplyNumeric(obj) {
//   for (let key in obj) {
//     if (typeof obj[key] == 'number') {
//       obj[key] *= 2;
//     }
//   }
//   return obj;
// }

// console.log(multiplyNumeric(menu))

// TODO : Array looping Assignment

//! Q1 : Uses forEach to print all product names.

// const products = document.querySelectorAll('li');

// console.log('foreach:===========');

// products.forEach((product) => {
// console.log(` ${product.textContent}`);
// });

//! Q2 : Uses map to create an array of numbers from data-price.

// const prices = document.querySelectorAll('[data-price]');

// console.log('map:===========');

// const values = Array.from(prices).map((price) => Number(price.dataset.price));

// console.log(values);

//! Q3 : Uses filter to keep only prices greater than 15.

// console.log('filter:===========');

// const filterdPrices = values.filter(price => price>=15)

// console.log(filterdPrices)

/*
 TODO : 
 Write the function camelize(str) that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.

That is: removes all dashes, each word after dash becomes uppercased.

Examples:

camelize("background-color") == 'backgroundColor';
camelize("list-style-image") == 'listStyleImage';
camelize("-webkit-transition") == 'WebkitTransition';
P.S. Hint: use split to split the string into an array, transform it and join back.

*/

// function camelize(str) {
// const strToArr = str.split('-');
// const tranformArray = strToArr.map((word, index) =>
// index === 0 ? word : word[0].toUpperCase() + word.slice(1)
// );
// const resultIntoStr = tranformArray.join('');
// return resultIntoStr;
// }

// console.log(camelize('background-color'));
// console.log(camelize('list-style-image'));
// console.log(camelize('-webkit-transition'));

// const numbers = [1, 2, 3, 4, 5];
// Use map to create a new array where each number is doubled
// const doubled = numbers.map((number) => number * 2);
// console.log(doubled);

// const words = ['hello', 'world', 'javascript'];
// Use map to create a new array where each word is uppercased

// const upperCased = words.map((word) => word.toUpperCase());
// console.log(upperCased);

// const users = [
// { name: 'John', age: 25 },
// { name: 'Jane', age: 30 },
// { name: 'Bob', age: 35 },
// ];
// Use map to create an array of just the names

// const names = users.map((user) => user.name);

// console.log(names);

// const fruits = ['apple', 'banana', 'orange'];
// Use map to create: ['1. apple', '2. banana', '3. orange']

// const orderedFruits = fruits.map((fruit, index) => `${index+1}.${fruit}`);
// console.log(orderedFruits);

// const evenOddNumbers = [1, 2, 3, 4, 5, 6];
// Use map to create an array where even numbers are doubled, odd numbers stay the same

//! with filtering first , the final result won't include the odd numbers , should be  checking in a single map if it's even then return it doubled , if odd return it as it is
// const onlyEven = evenOddNumbers.filter(even=> even % 2==0)

// const doubleEven = onlyEven.map(even => even *2)

// console.log(doubleEven)

// const capitalFirstLetter = ['john doe', 'jane smith', 'bob wilson'];
// Use map to capitalize the first letter of each name

//! if you wanted the start of every name like John Doe , you should split the name first then join
// const firstLetterCaps = capitalFirstLetter.map (name => name[0].toUpperCase()+name.slice(1))

// console.log(firstLetterCaps)

// ? End of General Quesitons

// ?: Start of the for loop Questions

// ! Q1 for loop ✅
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }
// ! Q2 Count down for loop ✅
// for (let i = 10; i >= 1; i--) {
//   console.log(i);
// }

// !  Q3 Even Numbers ✅
// for (let i = 2; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// ! Q4 Skip Count ✅
// for (let i =0 ; i<=30 ; i+=3) {
//   console.log(i)
// }
// ! Q5: Print Array Elements  ✅
// const colors = ['red', 'blue', 'green', 'yellow'];
// for (let i=0 ; i<colors.length ; i++) {
//   console.log(colors[i])
// }

// ! Q6: Sum Array Elements ✅
// const numbers = [5, 10, 15, 20, 25];
// let sum = 0;
// for (let i = 0; i < numbers.length; i++) {
//   sum += numbers[i];
//   console.log(sum);
// }

// ! Q7: Find Maximum ✅
// const scores = [85, 92, 78, 96, 88];
// compare the first element with others
// let max = scores[0];

// console.log('my solution');
// for (let i = 0; i < scores.length; i++) {
//   if (scores[i] > max) {
//     max = scores[i];
//   }
// }
// console.log(max);

// console.log('GFG solution');

// function largest(arr) {
// let max = arr[0];

// Traverse from second and compare
// every element with current max
// for (let i = 1; i < arr.length; i++) if (arr[i] > max) max = arr[i];

// return max;
// }

// ! Q8 Count Specific Elements
// Use a for loop to count how many 'A' grades there are
const grades = ['A', 'B', 'A', 'C', 'A', 'B'];

// ? for loop solution

console.log("for loop solution")
let countA = 0;

for (let i = 0; i < grades.length; i++) {
  if (grades[i] === 'A') {
    countA++;
  }
}
console.log(`Number of A grades: ${countA}`);

// console.log("HOF solution")
// ? Higher Order Function solution 

const gradesToLowerCase = grades.filter(grade => grade === 'A')

console.log(gradesToLowerCase.length)


// ! Q13: Reverse Array (Without reverse()) ✅
// function reverseWhile(arr) {
//   const output = [];
//   while (arr.length) {
//     output.push(arr.pop());
//   }
//   return output;
// }

// console.log(reverseWhile([1, 3, 4, 8, '7', false]));

// function reverseForBackwards(arr) {
//   const output = [];
//   for (let i = arr.length - 1; i >= 0; i--) {
//     output.push(arr[i]);
//   }
//   return output;
// }

// console.log(reverseForBackwards([1, 3, 4, 8, '7', false]));

// ? End of the for loop Questions
