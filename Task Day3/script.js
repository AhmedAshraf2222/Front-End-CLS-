/*****************************1****************************/
// var y;
// console.log(y);

// console.log(y);

// var x = 10;
// var y = 20;
// console.log(y * x - 2);

// var y;
// console.log(typeof y);

// var x = "1";
// var y = 2;
// console.log(x + y);

// var x = 1;
// var y = true;
// console.log(x + y);

/*****************************2****************************/

// var promptstr = prompt("Enter the message");
// while (promptstr === "") {
//   if (promptstr === null) break;
//   promptstr = prompt("Enter the message");
// }

// for (var i = 1; i < 7; i++) {
//   if (promptstr === null) break;
//   document.write("<h" + i + ">" + promptstr + "</h" + i + ">");
// }

/*****************************3****************************/

// var userInput;
// var result = 0;

// do {
//   userInput = prompt("Enter a number");
//   if (userInput === null) {
//     break;
//   } else if (userInput === "") {
//     alert("Please enter a valid number");
//     continue;
//   }
//   userInput = Number(userInput);
//   if (isNaN(userInput)) {
//     alert("Please enter a valid number");
//     continue;
//   } else if (userInput === 0) {
//     break;
//   } else {
//     result += userInput;
//   }
// } while (result < 100);

// console.log("The result is " + result);

/*****************************4****************************/

/* 
On contact page prompt user to enter his name, make sure that name is string, 
and let the user enter his birth year and make sure that it is a number, and it is 
less than 2010, and then calculate his age. For each prompt if user input valid 
show him next prompt, if not valid show him the same prompt again until user 
enters it correctly (use loops). And after validating user input, write all user 
input on the page in that format: 
Name: ahmed 
Birth year: 1981 
Age: 30
*/

var userName;
do {
  userName = prompt("please enter your name");
  if (userName === null) {
    userName = prompt(
      "are you sure you want to cancel? please enter your name"
    );
    if (userName === null) break;
    continue;
  } else if (userName === "") {
    alert("please enter a valid name");
    continue;
  }
} while (!isNaN(userName));

var birthYear;
do {
  birthYear = prompt("please enter your birth year");
  if (birthYear === null) break;
  else if (birthYear === "") {
    alert("please enter a valid birth year");
    continue;
  }
  birthYear = Number(birthYear);
} while (isNaN(birthYear) || birthYear >= 2010 || birthYear < 1900);

var age = 2025 - birthYear;
document.write(
  userName == null ? "No Name" + "<br>" : "Name: " + userName + "<br>"
);
document.write("Birth year: " + birthYear + "<br>");
document.write("Age: " + age + "<br>");
