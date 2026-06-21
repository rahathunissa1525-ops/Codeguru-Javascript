// 2. Fix the Errors
let city = "Delhi";
let graduationYear = 2027;
let isHosteller = true;
let cgpa = 8.5;
let student = {
    course: "BSc",
    collegeName: "Govt College"
};

/* Errors and Reasons
1. "Delhi" was not in quotes → JavaScript treats it as a variable name.
2. "TRUE" is invalid → JavaScript uses lowercase true.
3. "BSc" and "Govt College" are strings and must be in quotes.
4. graduationYear can be stored as a number instead of a string.*/

// 3. Swap the Values
let firstName = 'Arjun';
let lastName = 'Reddy';

let temp = firstName;
firstName = lastName;
lastName = temp;

console.log(firstName);
console.log(lastName);

/* Explaination 
1. temp stores "Arjun".
2. firstName gets "Reddy".
3. lastName gets the value stored in temp, which is "Arjun".*/

// 4. Valid or Invalid?
let 123name = "Ravi";
/* Invalid 
Variable names cannot start with a number. */
// correct 
let name123 = "Ravi";

let $amount = 2000;
/* Valid 
Reason: $ is allowed in JavaScript variable names.*/

let var = "keyword";
/* Invalid 
Reason: var is a reserved keyword.*/
// Correct
let userVar = "keyword";

let is-Eligible = true;
/* Invalid 
Reason: Hyphen (-) is treated as the subtraction operator.*/
// Correct
let isEligible = true;

let homeTown = "Chennai";
/* Valid
Reason: Starts with a letter and follows naming rules.*/

/* Section-2  Type Conversion
1. Predict the Output*/
console.log('20' + '5' + 3);
/* Output: 2053
Reason
1. '20' + '5' → '205'
2. '205' + 3 → '2053'
3. + with a string performs string concatenation.*/

console.log(4 + '6' + 2);
/* Output: 462
Reason
1. 4 + '6' → '46'
2. '46' + 2 → '462'
3. Once a string appears with +, concatenation happens.*/

console.log('8' * 2 + '2');
/* Output: 162
Reason
1. '8' * 2 → 16
2. 16 + '2' → '162'
3. Because multiplication converts '8' into number 8.*/

console.log('7' + 2 * 3);
/* Output: 76
Reason
1. 2 * 3 → 6
2. '7' + 6 → '76'
3. Multiplication has higher precedence than addition.*/

/* 2. Implicit vs Explicit Conversion
Part A – Implicit Conversion
Example 1: + creates a string */
console.log(10 + "5");
// Output: 105
//Reason: Number 10 becomes string "10" and concatenates.

//Example 2: * creates a number
console.log("6" * 4);
// Output: 24
//Reason: String "6" is converted to number 6, then multiplied by 4.

//Part B – Explicit Conversion
// Using String()
console.log(String(10) + "5");
// Output: 105
//Reason: Number 10 is explicitly converted to string "10" and concatenated with "5".

// Using Number()
console.log(Number("6") * 4);
// Output: 24
//Reason: String "6" is explicitly converted to number 6, then multiplied by 4.

// 3. Mix Data Types
let a = '5';
let b = 2;
let c = true;

console.log(a + b + c);
console.log(Number(a) + b + c);
console.log(a + c);
console.log(a * (b + c));

// Example 1
console.log(a + b + c);
/* Output: 52true
Reason
1. '5' + 2 → '52'
2. '52' + true → '52true'
3. String concatenation occurs.*/

// Example 2
console.log(Number(a) + b + c);
/* Output: 8
Reason
1. Number(a) → 5
2. 5 + 2 → 7
3. 7 + true → 8 (true is converted to 1)*/

// Example 3
console.log(a + c);
/* Output: 5true
Reason
1. '5' is a string.
2. true becomes "true" during concatenation.
3. Result: "5true".*/

// Example 4
console.log(a * (b + c));
/* Output: 15
Reason
1. b + c → 2 + true → 2 + 1 → 3
2. '5' * 3 → 15
3. Multiplication converts '5' to number 5.*/