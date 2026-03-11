// let num = prompt("Enter the number :");
// if (num % 10 ==0){
//     console.log("the number is good and the number is divisible by 10.");

// }
// else{
//     console.log("the nuber is not good and the nuber is not divisile by 10.");
// }





// let name = prompt("Enter the name :");
// let age = prompt("Enter the age :");
// console.log(`${name} is ${age} years old.`);


// let num = prompt("Enter the number :");
// let num = 3;
// switch(num){
//     case 1:
//         console.log("January, fabruary,march");
//         break;
//     case 2:
//         console.log("April, May, June");
//         break;
//     case 3:
//         console.log("July, August, September");
//         break;
//     case 4:
//         console.log("October, November, December");
//         break;
//     default:
//         console.log("Invalid number. Please enter a number between 1 and 4.");
// }



// let str = prompt("ENter the string start with 'a' and 'A' :");
// if((str[0]== 'a' || str[0] == 'A') && str.length>5){
//     console.log("the string is good and the string start with 'a' and 'A'.");
// }else{
//     console.log("the string is not good and the string does not start with 'a' and 'A'.");
// }



// let a = prompt("Eneter the first number :");
// let b = prompt("Eneter the second number :");
// let c = prompt("Eneter the third number :");
// if(a>b && a>c){
//     console.log(`${a} is the greatest number.`);
// }
// else if(b>a && b>c){
//     console.log(`${b} is the greatest number.`);
// }
// else{
//     console.log(`${c} is the greatest number.`);
// }


let num1 = prompt("Enter the first number :");
let num2 = prompt("Enter the second number :");
if(num1[num1.length-1] == num2[num2.length-1]){
    console.log("the numbers are good and the last digit of both numbers is same.");
}
else{    console.log("the numbers are not good and the last digit of both numbers is not same.");
}