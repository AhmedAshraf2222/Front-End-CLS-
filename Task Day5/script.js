function printDay(dateString) {
    var date = new Date(dateString);
    var day = date.getDay();
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    return days[day]
}


var day = printDay("2015-03-25");
console.log(day);


/******************************************2***************************************/

// function add(x, y) {
//     if (arguments.length != 2) {
//         throw "error arg must be 2 ";
//     }
//     else {
//         return x + y;
//     }
// }

// console.log(add(5, 3, 5))

/******************************************3***************************************/

// function add() {
//     var result = 0;
//     for (var i = 0; i < arguments.length; i++) {
//         if (isNaN(arguments[i])) {
//             throw "parameters must be Numbers"
//         }
//         else {

//             result += Number(arguments[i]);
//         }
//     }
//     return result;
// }
// console.log(add(2, 5, 6, 4))


/******************************************4***************************************/

// function reverse() {
//     var reversedArray = [];
//     for (var i = arguments.length - 1; i >= 0; i--) {
//         reversedArray[arguments.length - 1 - i] = arguments[i];
//     }
//     return reversedArray;
// }

// console.log(reverse(1, 2, 3, 4, 5))