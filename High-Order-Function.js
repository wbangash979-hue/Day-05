// Activity 5: Higher-Order Functions

// Task 9: Write a higher-order function that takes a function and a number, and calls the function that many times.


// function Greeting(func, Times) {
// for( let i = 0 ; i < Times; i++) {
//    func()           // call the another function
// }
// }
// Greeting(() =>   console.log("Hello!"), 3);





// Task 10: Write a higher-order function that takes two functions and a value, applies the first function to the value, and then applies the second function to the result.


function HighOrderFun(add, square, val) {
   return add(square(val))
}

function add(x) {
   return x  + 5  
}


function square(x) {
   return x * 2
} 

let resault = (add, square , 10)

console.log(resault);



