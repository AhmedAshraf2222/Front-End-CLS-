// do {
//     var strPalindrome = prompt("Enter Your palindrome string");
//     while (strPalindrome == "" || strPalindrome == null) {
//         alert("Invalid Input, Please enter a valid string");
//         var strPalindrome = prompt("Please enter your palindrome string");
//     }
//     break;
// } while (true);

// do {
//     var textCase = prompt(" consider case of the entered string or not (Y/N)");
//     while (textCase == "" || textCase == null) {
//         alert("Invalid Input, Please enter Y or N");
//         var textCase = prompt("Please enter Y or N for considr case");
//     }
// } while (textCase.toUpperCase() != "Y" && textCase.toUpperCase() != "N");


// var words = strPalindrome.trim().split(/\s+/);
// var isAllPalindrome = true;

// if (textCase.toUpperCase() == "Y") {

//     for (var i = 0; i < words.length; i++) {
//         var reversedStr = words[i].split("").reverse().join("");
//         if (words[i] != reversedStr) {
//             isAllPalindrome = false;
//             break;
//         }
//     }

//     if (isAllPalindrome) {
//         document.write("The entered string is a palindrome");
//     } else {
//         document.write("The entered string is not a palindrome");
//     }
// }

// else if (textCase.toUpperCase() == "N") {

//     for (var i = 0; i < words.length; i++) {
//         var lowerStr = words[i].toLowerCase();
//         var reversedStr = lowerStr.split("").reverse().join("");
//         if (lowerStr != reversedStr) {
//             isAllPalindrome = false;
//             break;
//         }
//     }

//     if (isAllPalindrome) {
//         document.write("The entered string is a palindrome");
//     } else {
//         document.write("The entered string is not a palindrome");
//     }
// }




/*=================================================2============================================*/

// do {
//     var message = prompt("Enter Your text message");
//     while (message == "" || message == null) {
//         alert("Invalid Input, Please enter a valid string");
//         var message = prompt("Please enter your text message");
//     }
//     break;
// } while (true);

// var count = 0;
// for (var i = 0; i < message.length; i++) {
//     if (message[i] == "e" || message[i] == "E") {
//         count++;
//     }
// }
// document.write("The number of 'e' or 'E' in the entered message is: " + count);



/*=================================================3============================================*/

// do {
//     var raduis = prompt("Enter circle raduis");
//     if (raduis === null) {
//         var confirmExit = confirm("Are you sure you want to cancel?");
//         if (confirmExit) break;
//         else continue;
//     }
//     while (raduis == "" || isNaN(raduis) || Number(raduis) < 0) {
//         if (Number(raduis) < 0) alert("Invalid Input, Please enter a positive number");
//         else alert("Invalid Input, Please enter a valid number");
//         raduis = prompt("Please enter your circle raduis");
//         if (raduis === null) {
//             var confirmExit = confirm("Are you sure you want to cancel?");
//             if (confirmExit) break;
//         }
//     }
//     break;
// } while (true);

// var area = Math.PI * Math.pow(raduis, 2);
// document.write("The area of the circle is: " + area);


/*=================================================4============================================*/

// do {
//     var num = prompt("Enter the value you want to calculate its square root");
//     while (num == "" || num == null || isNaN(num)) {
//         alert("Invalid Input, Please enter a valid number");
//         var num = prompt("Please enter the value you want to calculate its square root");
//     }
//     break;
// } while (true);

// var area = Math.sqrt(num);
// document.write("The square root of your number is: " + area);


/*=================================================5============================================*/

// var arr = [];
// for (var i = 1; i <= 3; i++) {
//     do {
//         var num = prompt("Enter the value of number " + i + ":");
//         while (num == "" || num == null || isNaN(num)) {
//             alert("Invalid Input, Please enter a valid number");
//             var num = prompt("Please enter the value of number " + i + ":");
//         }
//         break;
//     } while (true);
//     arr.push(Number(num));
// }

// document.write("sum of the 3 values " + arr[0] + "+" + arr[1] + "+" + arr[2] + "=" + (arr[0] + arr[1] + arr[2]) + "<br>");
// document.write("multiplication of the 3 values " + arr[0] + "*" + arr[1] + "*" + arr[2] + "=" + (arr[0] * arr[1] * arr[2]) + "<br>");

// var divisionResult = arr[0];
// var divisionExpression = arr[0].toString();

// for (var j = 1; j < arr.length; j++) {
//     if (arr[j] != 0) {
//         divisionResult /= arr[j];
//         divisionExpression += "/" + arr[j];
//     } else {
//         divisionExpression += "/0";
//     }
// }

// document.write("division of the 3 values: " + divisionExpression + " = " + divisionResult + "<br>");



/*=================================================6============================================*/


// var arr = [];
// for (var i = 1; i <= 5; i++) {
//     do {
//         var num = prompt("Enter the value of number " + i + ":");
//         while (num == "" || num == null || isNaN(num)) {
//             alert("Invalid Input, Plea0se enter a valid number");
//             var num = prompt("Please enter the value of number " + i + ":");
//         }
//         break;
//     } while (true);
//     arr.push(Number(num));
// }

// for (var j = 0; j < arr.length; j++) {
//     var temp = 0;
//     for (var k = j + 1; k < arr.length; k++) {
//         if (arr[j] > arr[k]) {
//             temp = arr[j];
//             arr[j] = arr[k];
//             arr[k] = temp;
//         }
//     }
// }
// var ascArr = arr;
// document.write("The sorted array in ascending order is: " + ascArr + "<br>");
// var desArr = arr.reverse();
// document.write("The sorted array in descending order is: " + desArr);
