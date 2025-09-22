// // // // 1)

// // // var firstName =prompt("Enter your first Name");

// // // var lastName =prompt("Enter your lastname Name");

// // // document.write("Hello",firstName+lastName);

// // // 2)

// // // var userPhone =prompt("Enter your favourite mobile model");

// // // var a ="My favourite phone is : "+userPhone;

// // // var inputLen = userPhone.length

// // // var b ="Length of String :"+inputLen;

// // // document.write(a,"<br>");

// // // document.write(b);

// // // 3)

// // // var str = "Pakistani";

// // // var a =str.indexOf("n");

// // // document.write("String :"+str,"<br>")

// // // document.write("Index of 'n' :"+a )

// // // 4)

// // // var word = "Hello World";
// // //     var lastIndex = word.lastIndexOf('l');
// // //     document.write("<h2>String: " + word + "</h2>");
// // //     document.write("<h2>Last index of 'l': " + lastIndex + "</h2>");

// //     // 5)

// //     //   var word = "Pakistani";
// //     // var charAtIndex3 = word.charAt(3); 
// //     // document.write("<h2>String: " + word + "</h2>");
// //     // document.write("<h2>Character at index 3: " + charAtIndex3 + "</h2>");

// //     // 6)

// //     // var firstName = prompt("Enter your first name:");
// //     // var lastName = prompt("Enter your last name:");
// //     // var fullName = firstName.concat(" ", lastName);
// //     // document.write("<h2>Hello, " + fullName + "!</h2>");

// //     // 7)

// //     //  var city = "Hyderabad";
// //     // var newCity = city.replace("Hyder", "Islam");
// //     // document.write("<h2>City: " + city + "</h2>");
// //     // document.write("<h2>After replacement: " + newCity + "</h2>");

// //     // 8)

// //     //     var message = "Ali and Sami are best friends. They play cricket and football together.";
// //     // var newMessage = message.replace(/and/g, "&");
// //     // document.write("<h2>Original Message: " + message + "</h2>");
// //     // document.write("<h2>After Replacement: " + newMessage + "</h2>");

// //     // 9)

// //     //     var str = "472";
// //     // var num = Number(str);
// //     // document.write("<h2>Value: " + str + "</h2>");
// //     // document.write("<h2>Type: " + typeof str + "</h2>");
// //     // document.write("<h2>Value after conversion: " + num + "</h2>");
// //     // document.write("<h2>Type after conversion: " + typeof num + "</h2>");

// //     // 10)

// //     var userInput = prompt("Enter some text:");
// // var upperCase = userInput.toUpperCase();
// // document.write("<h2>User Input: " + userInput + "</h2>");
// // document.write("<h2>Upper Case: " + upperCase + "</h2>");

// // // 11)

// // var userInput = prompt("Enter some text:");
// // var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
// // document.write("<h2>Title Case: " + titleCase + "</h2>");

// // // 12)

// // var num = 35.36;
// // var str = num.toString().replace(".", "");
// // document.write("<h2>Number: " + num + "</h2>");
// // document.write("<h2>Without dot: " + str + "</h2>");

// // // 13)

// // var username = prompt("Enter your username:");
// // var invalidChars = ['@', '.', ',', '!'];
// // var isValid = true;

// // for (var i = 0; i < username.length; i++) {
// //     if (invalidChars.includes(username[i])) {
// //         isValid = false;
// //         break;
// //     }
// // }

// // if (!isValid) {
// //     alert("Please enter a valid username without @ . , !");
// // } else {
// //     alert("Username accepted: " + username);
// // }

// // // 14)

// // var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// // var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// // var found = false;

// // for (var i = 0; i < A.length; i++) {
// //     if (A[i].toLowerCase() === userInput) {
// //         found = true;
// //         break;
// //     }
// // }

// // if (found) {
// //     alert(userInput + " is available at index " + i + " in our bakery.");
// // } else {
// //     alert("We are sorry, " + userInput + " is not available in our bakery.");
// // }

// // // 15)

// // var password = prompt("Enter your password:");

// // function isValidPassword(pwd) {
// //     if (pwd.length < 6) return false;
// //     if (!isNaN(pwd.charAt(0))) return false;
// //     if (!/[a-zA-Z]/.test(pwd) || !/[0-9]/.test(pwd)) return false;
// //     return true;
// // }

// // if (isValidPassword(password)) {
// //     alert("Password is valid.");
// // } else {
// //     alert("Password must be at least 6 characters long, not start with a number, and contain both letters and numbers.");
// // }

// // // 16)

// // var university = "University of Karachi";
// // var arr = university.split("");

// // for (var i = 0; i < arr.length; i++) {
// //     document.write(arr[i] + "<br>");
// // }

// // // 17)

// // var userInput = prompt("Enter any string:");
// // var lastChar = userInput.charAt(userInput.length - 1);
// // document.write("<h2>Last character of input: " + lastChar + "</h2>");

// // // 18)

// // var text = "The quick brown fox jumps over the lazy dog";
// // var lowered = text.toLowerCase();
// // var count = lowered.split("the").length - 1;
// // document.write("<h2>Text: " + text + "</h2>");
// // document.write("<h2>Number of occurrences of 'the': " + count + "</h2>");

// // 19)

// var num = +prompt("Enter a positive integer:");
// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num) + "<br>");

// // 20)

// var num = +prompt("Enter a negative floating point number:");
// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num) + "<br>");

// // 21)

// var num = +prompt("Enter a number to find its absolute value:");
// var absolute = Math.abs(num);
// document.write("Absolute value of " + num + " is " + absolute);

// // 22)

// var dice = Math.floor(Math.random() * 6) + 1;
// document.write("Random dice value: " + dice);

// // 23)

// var toss = Math.floor(Math.random() * 2) + 1;
// var result = (toss === 1) ? "Heads" : "Tails";
// document.write("Random coin value: " + result);

// // 24)

// var randomNumber = Math.floor(Math.random() * 100) + 1;
// document.write("Random number between 1 and 100: " + randomNumber);

// // 25)

// var weightInput = prompt("Enter your weight:");
// var weight = parseFloat(weightInput);
// document.write("The weight of user is " + weight + " kilograms");

// // 26)

// var secret = Math.floor(Math.random() * 10) + 1;
// var userGuess = +prompt("Guess the secret number (1 to 10):");

// if (userGuess === secret) {
//     alert("Congratulations! You guessed the correct number.");
// } else {
//     alert("Try again! The secret number was " + secret);
// }
