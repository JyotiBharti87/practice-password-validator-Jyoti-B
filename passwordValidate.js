/*Task
Write a program to prompt the user for a password. The password should meet all
these requirements:
● The password must be at least 8 characters long.
● The password must contain at least one uppercase letter.
● The password must contain at least one number.
● If the password does not meet all the requirements, the program should
keep asking the user for a new password until they provide a valid one.
*/
'use strict';

const input = require('readline-sync');
function checkValidPassword() {
    let isValid = false;
    
    do {
        // Get the password from user
        const password = input.question("Please enter your PASSWORD: ");
        
        // Check password requirements
        // .test() method that tests whether string matches a pattern
        const hasUpperCase = /[A-Z]/.test(password); // Check for uppercase letters
        const hasLowerCase = /[a-z]/.test(password); // Check for lowercase letters
        const hasNumber = /[0-9]/.test(password); // Check for numbers

        // Check if password meets all criteria
        if (password.length < 8) { 
            console.log("Password must be at least 8 characters long!");
            continue; // Skip to next iteration
        }
        if (!hasUpperCase) {
            console.log("Password must contain at least one uppercase letter!");
            continue;
        }
        if (!hasLowerCase) {
            console.log("Password must contain at least one lowercase letter!");
            continue;
        }
        if(!hasNumber) {
            console.log("Password must contain at least one number!");
            continue;
        }
        console.log("Your password is valid!");
        isValid = true;
        
    } while (!isValid); // Repeat until valid password is entered
    
    return true; // Indicate successful
}

// Call the function to start password validation
checkValidPassword();