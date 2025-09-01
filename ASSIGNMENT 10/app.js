//  ----------- -:(Chapter No 21 - 25 Question 01):- -----------

let firstName = prompt("Write Your First Name");
let lastName = prompt("Write Your Last Name");

console.log(firstName);
console.log(lastName);


let fullName = firstName + "   " + lastName;

document.write (fullName);



//  ----------- -:(Chapter No 21 - 25 Question 02):- -----------

document.write ("<h1>----------- -:(Question No 01:- -----------</h1>");
let phone = prompt ("Write Your Favorite Phone Name");

document.write ("My Favorite Phone is:" + phone);
document.write ("Length of string:" + phone.length)



// ------------ -:(Chapter No 21 - 25 Question No 03):- ------------

let string = "Pakistani";
let index = string.indexOf("n");

document.write ("<h1>------------ -:(Question No 03):- ------------</h1>");
document.write ("String: " + string);
document.write ("<br> <br>");
document.write ('Index Of "n": ' + index);



// ------------ -:(Chapter No 21 - 25 Question No 04):- ------------

let word = "Hello World";
let indexL = word.lastIndexOf("l");

document.write ("<h1>------------ -:(Question No 04):- ------------</h1>");
document.write ("String: " + word);
document.write ("<br> <br>");
document.write ('Last Index Of "l": ' + indexL);



// ------------ -:(Chapter No 21 - 25 Question No 05):- ------------


let Pakistani = "Pakistani";
let character = Pakistani.charAt("3");

document.write ("<h1>------------ -:(Question No 05):- ------------</h1>");
document.write ("String: " + Pakistani);
document.write ("<br> <br>");
document.write ('Character at Index "3": ' + character);



// ------------ -:(Chapter No 21 - 25 Question No 06):- ------------

document.write ("<h1>------------ -:(Question No 06):- ------------</h1>");
document.write ("<br> <br>");
let first = prompt ("Write Your first name:");
let last = prompt ("Write Your Last name:");

let full = first.concat(" " + last);

document.write ("Hello " + full + "! Welcome 😊");



// ------------ -:(Chapter No 21 - 25 Question No 07):- ------------

let city = "Hyderabad";
let replace = city.replace("Hyder" , "Islam");

document.write ("<h1>------------ -:(Question No 07):- ------------</h1>");
document.write ("City: " + city);
document.write ("<br> <br>");
document.write ('After Replacement: ' + replace);



// ------------ -:(Chapter No 21 - 25 Question No 08):- ------------

let message = "Ali and Sami are best friends. They play cricket and football together.";
let message2 = message.replace("and" , "&");

document.write ("<h1>------------ -:(Question No 08):- ------------</h1>");
document.write ("Message: " + message);
document.write ("<br> <br>");
document.write ('After Replacement: ' + message2);



// ------------ -:(Chapter No 21 - 25 Question No 09):- ------------

let value = "472";
let num = Number(value);

document.write ("<h1>------------ -:(Question No 09):- ------------</h1>");
document.write ("Value: " + value);
document.write ("<br>");
document.write ("Type:  " + typeof(value));
document.write ("<br> <br>");
document.write ("Value: " + num);
document.write ("<br>");
document.write ("Type:  " + typeof(num));



// ------------ -:(Chapter No 21 - 25 Question No 10):- ------------

document.write ("<h1>------------ -:(Question No 10):- ------------</h1>");
let userInpt = prompt("Enter something:");

document.write ("User Input: " + userInpt);
document.write ("<br> <br>");
document.write ("Upper Case: " + userInpt.toUpperCase());



// ------------ -:(Chapter No 21 - 25 Question No 11):- ------------

document.write ("<h1>------------ -:(Question No 11):- ------------</h1>");
let user = prompt("Enter something:");
let titleCase = user.charAt(0).toUpperCase() + user.slice(1).toLowerCase();

document.write ("User Input: " + user);
document.write ("<br> <br>");
document.write ("Title Case: " + titleCase);



// ------------ -:(Chapter No 21 - 25 Question No 12):- ------------

document.write ("<h1>------------ -:(Question No 12):- ------------</h1>");
let number = prompt("Write any decimal Number:");
let result = number.replace("." , "");

document.write ("Number: " + number);
document.write ("<br> <br>");
document.write ("Result: " + result);



// ------------ -:(Chapter No 21 - 25 Question No 13):- ------------

document.write ("<h1>------------ -:(Question No 13):- ------------</h1>");
var userEmail = prompt("Enter your username:");

if (userEmail.includes(".") && userEmail.includes("@")) {
    alert("Username is valid");
} else {
    alert("Please enter a valid username");
}

document.write ("User Email: " + userEmail);



// ------------ -:(Chapter No 21 - 25 Question No 14):- ------------

document.write("<h1>------------ -:(Question No 14):- ------------</h1>");

let bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// Remove spaces + lowercase
userInput = userInput.trim().toLowerCase();

// Lowercase array
let lowerCase = [
    bakeryItems[0].toLowerCase(),
    bakeryItems[1].toLowerCase(),
    bakeryItems[2].toLowerCase(),
    bakeryItems[3].toLowerCase(),
    bakeryItems[4].toLowerCase()
];

// Search
let ind = lowerCase.indexOf(userInput);

if (index !== -1) {
    document.write (userInput + " is available at index " + ind + " in our bakery");
} else {
    document.write ("We are sorry. " + userInput + " is not available in our bakery");
}



// ------------ -:(Chapter No 21 - 25 Question No 15):- ------------

document.write("<h1>------------ -:(Question No 15):- ------------</h1>");

let password = prompt("Enter your password:");
document.write("Entered password: " + password + "<br>");

if (password.length < 6) {
    document.write("Password must be at least 6 characters long<br>Please enter a valid password");
}
else if (!isNaN(password[0])) {
    document.write("Password can not begin with a number<br>Please enter a valid password");
}
else {
    let hasAlphabet = false, hasNumber = false;

    for (let i = 0; i < password.length; i++) {
        let code = password.charCodeAt(i);
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) hasAlphabet = true;
        if (code >= 48 && code <= 57) hasNumber = true;
    }

    if (hasAlphabet && hasNumber) {
        document.write("Password is valid ✅");
    } else {
        document.write("Password must contain both alphabets and numbers<br>Please enter a valid password");
    }
}



// ------------ -:(Chapter No 21 - 25 Question No 16):- ------------

document.write("<h1>------------ -:(Question No 16):- ------------</h1>");

var university = "University of Karachi";
document.write(university[0] + "<br>");
document.write(university[1] + "<br>");
document.write(university[2] + "<br>");
document.write(university[3] + "<br>");
document.write(university[4] + "<br>");
document.write(university[5] + "<br>");
document.write(university[6] + "<br>");
document.write(university[7] + "<br>");
document.write(university[8] + "<br>");
document.write(university[9] + "<br>");
document.write(university[10] + "<br>");
document.write(university[11] + "<br>");
document.write(university[12] + "<br>");
document.write(university[13] + "<br>");
document.write(university[14] + "<br>");
document.write(university[15] + "<br>");
document.write(university[16] + "<br>");
document.write(university[17] + "<br>");
document.write(university[18] + "<br>");
document.write(university[19] + "<br>");
document.write(university[20] + "<br>");



// ------------ -:(Chapter No 21 - 25 Question No 17):- ------------

document.write("<h1>------------ -:(Question No 17):- ------------</h1>");

var userIn = prompt("Enter a word:");
var lastIndex = userIn.length - 1;
var lastChar = userIn[lastIndex];
document.write("User input: " + userIn + "<br>");
document.write("Last character of input: " + lastChar);



// ------------ -:(Chapter No 21 - 25 Question No 18):- ------------

document.write("<h1>------------ -:(Question No 18):- ------------</h1>");

var text = "The quick brown fox jumps over the lazy dog";
var lowerText = text.toLowerCase();

if (lowerText.indexOf("the") !== -1) {
    document.write("Word 'the' found in text.");
} else {
    document.write("Word 'the' not found in text.");
}






// ------------ -:(Chapter No 25 - 30 Question No 01):- ------------

document.write ("<h1>------------ -:(Question No 01):- ------------</h1>");
document.write ("<br>");
let usersIn = prompt ("Write Any positive Number.....");

document.write ("Number: " + usersIn);
document.write ("<br>");
document.write ("Round off Value:  " + Math.round(usersIn));
document.write ("<br>");
document.write ("Floor Value: " + Math.floor(usersIn));
document.write ("<br>");
document.write ("Ceil Value: " + Math.ceil(usersIn));



// ------------ -:(Chapter No 25 - 30 Question No 02):- ------------

document.write ("<br>");
document.write ("<br>");
document.write ("<h1>------------ -:(Question No 02):- ------------</h1>");
document.write ("<br>");
let userInp = prompt ("Write Any Negative Number.....");

document.write ("Number: " + userInp);
document.write ("<br>");
document.write ("Round off Value:  " + Math.round(userInp));
document.write ("<br>");
document.write ("Floor Value: " + Math.floor(userInp));
document.write ("<br>");
document.write ("Ceil Value: " + Math.ceil(userInp));



// ------------ -:(Chapter No 25 - 30 Question No 03):- ------------

document.write ("<br>");
document.write ("<br>");
document.write ("<h1>------------ -:(Question No 03):- ------------</h1>");
document.write ("<br>");
let person = prompt ("Enter A Negative Number.....");
let abs = Math.abs(person);

document.write ("Absolute Value of: " + person + " is " + abs);



// ------------ -:(Chapter No 25 - 30 Question No 04):- ------------

 document.write ("<br>");
 document.write ("<br>");
 document.write ("<h1>------------ -:(Question No 04):- ------------</h1>");
 document.write ("<br>");
 
let rand1 = Math.ceil(Math.random() *6);
let rand2 = Math.ceil(Math.random() *6);

document.write ("Random Dice Value: " + rand1);
document.write ("<br>");
document.write ("Random Dice Value: " + rand2);



// ------------ -:(Chapter No 25 - 30 Question No 05):- ------------

 document.write ("<br>");
 document.write ("<br>");
 document.write ("<h1>------------ -:(Question No 05):- ------------</h1>");
 document.write ("<br>");
 
 let randNo1 = Math.ceil(Math.random() *2);

 if (randNo1 == 2) {
    document.write (randNo1);
     document.write ("<br>");
    document.write ("Random Coin Value: Heads ");
 } else {
    document.write (randNo1);
     document.write ("<br>");
    document.write ("Random Coin Value: Tail ");
 }



// ------------ -:(Chapter No 25 - 30 Question No 06):- ------------

 document.write ("<br>");
 document.write ("<br>");
 document.write ("<h1>------------ -:(Question No 06):- ------------</h1>");
 document.write ("<br>");
 
let randNo = Math.ceil(Math.random() *100);
document.write ("Random No Between 1 - 100: " + randNo);



// ------------ -:(Chapter No 25 - 30 Question No 07):- ------------

 document.write ("<br>");
 document.write ("<br>");
 document.write ("<h1>------------ -:(Question No 07):- ------------</h1>");
 document.write ("<br>");
 
 let userWeight = prompt ("Enter Your Weight Kilograms:");
 let weight = parseFloat(userWeight);

 document.write ("The Weight of user is:  " + weight + "  Kilograms");



// ------------ -:(Chapter No 25 - 30 Question No 08):- ------------

 document.write ("<br>");
 document.write ("<br>");
 document.write ("<h1>------------ -:(Question No 08):- ------------</h1>");
 document.write ("<br>");
 
 let randNum = Math.ceil(Math.random() *10);
 let userNum = prompt ("Enter A number Between 1 - 10");

 if (randNum == userNum) {
    document.write ("congratulation! " + "<br>" + "User Number: " + userNum + "<br>" + "Random Number: " + randNum);
 } else {
    alert ("Try Again!\n " + "User Number: " + userNum + "\nRandom Number: " + randNum);
 }