// // Feature Requests

// // 1. Even or Odd Function Script.

// function checkEvenOdd(num) {

//     if (num % 2 === 0) {
//         console.log(`${num} is Even Number`);
//     } else {

//         console.log(`${num} is odd Number`);
//     }
// }
// checkEvenOdd(4)  // Even
// checkEvenOdd(3)  //Odd




// // 2. Square Calculation Function Script
// function SquareCalculate(num) {
//     return num * num
// }

// console.log(SquareCalculate(3));    // 9
// console.log(SquareCalculate(5));    // 25


// // 3. Concatenation Function Script  (MEAN ADD THE 2 STRING)


// function concatinateString(str1, str2) {
//     console.log(str1 + str2);
// }

// concatinateString("John", "Doe")




// // 4. Sum Calculation Arrow Function..(MEAN FIND THE SUM OF 2 NUMBERS)

// function FindSum(num1, num2) {
//     return num1 + num2;
// }
// console.log(FindSum(3, 4));   // 7



// // 5. Higher-Order Function 


// function HighOrderFun(fun) {
//     for (let i = 0; i <= 3; i++)
//         fun()
// }


// function Greetting() {
//     console.log("Hello");
// }

// HighOrderFun(Greetting)






// function checkLetterInclude() {
//     let str = "Wahab"
//     console.log(str.includes("W"));
// }
// checkLetterInclude()






// // ### Activity 4: Function Parameters and Default Values

// // **Task 7: Return the Product of Two Parameters with a Default Value**


// function Product(num1, num2 = 10) {
//     return num1 * num2;
// }

// console.log(Product(10, 5));  // Resault = 45
// console.log(Product(10));  // Resault = 100  (BECAUSE THE SECOND PARAMETER IS AN DEFAULT VALUE WHICH IS 10)


// let a



// Task 10: Write a higher-order function that takes two functions and a value, applies the first function to the value, and then applies the second function to the result.

// function calculateSquare(num) {
//     return num * num;
// }
// console.log(calculateSquare(4));




// function applyFunctions(func1, func2, value) {
//     return func2(func1(value));
// }
// console.log(applyFunctions(calculateSquare, Math.sqrt, 16));  // Example: 4


function calculateSquare(num) {
    return num * num;
}
console.log(calculateSquare(16));
// Output: 16


function applyFunctions(func1, func2, value) {
    return func2(func1(value));
}
console.log(applyFunctions(calculateSquare, Math.sqrt, 16));

// Step 1: func1 = calculateSquare → calculateSquare(16) = 256
// Step 2: func2 = Math.sqrt → Math.sqrt(256) = 16
// Final output: 16



