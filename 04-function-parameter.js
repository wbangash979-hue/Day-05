// Activity 4: Function Parameters and Default Values

// Task 7: Write a function that takes two parameters and returns their product. Provide a default value for the 

function productTwoNum(num1, num2 = 1) {    // num2 = 1 mean it's a Default parameter if we does not pass any paramter it default take 1 the second parameter
    console.log(`${num1} * ${num2} = ${num1 * num2}`);
}
productTwoNum(5, 5)    // Resault is  25
productTwoNum(10, 4)  //Resault is 40
productTwoNum(10)   // Resaut is 10




// Task 8: Write a function that takes a person's name and age and returns a greeting message. Provide a default value for the age.


function greetingMsg(name, age = 20) {   // Default age is 20 if not pass automatically 20 is passed
 return name, age
} 
console.log(greetingMsg("muhammad", 30))    //Resault is Muhammad 30
console.log(greetingMsg("Umar"))            // Resault is Umar 20   Take 20 Defsult age

