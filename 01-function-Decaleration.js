// Activity 1: Function Declaration

// Task 1: Write a function to check if a number is even or odd and log the result to the console.

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log(`${num} is Even`);
    }
    else {
        console.log(`${num} is Odd`);
    }
}

checkEvenOdd(12)    // 12 is Even
checkEvenOdd(13)    // 13 is odd






// Task 2: Write a function to calculate the square of a number and return the result.

function squareNumber(num) {
    return num * num;
}
console.log(squareNumber(2));
