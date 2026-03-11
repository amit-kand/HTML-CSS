// let n = parseInt(prompt("Enter a number: "));

// for(let i = n; i<=n*10; i=i+n){
//     console.log("is: " + i);
// }


//nested for loop
// for(let i = 1; i<=3; i++){
//     console.log("Outer loop: " + i);
//     for(let j = 1; j<=3; j++){
//         console.log( j);
//     }
// }


//while loop
// let i= n;
// while(i<=n*10){
//     console.log("is: " + i);
//     i = i + n;
// }

// for(let j = n; j<=n*10; j = j +n){
//     console.log(j);
// }


// break statement
// let i = 0;
// while(i<=10){
//     console.log(i);
//     i++;
// }

// console.log("using brak statement")
// let j = 0;
// while(j<=10){
//     if(j==3){
//         break;
//     }
//     console.log(j);
//     j++;
// }


//loop with array

// let fruits = ["mango", "apple", "banana","litchi","orange"];
// for(let i=0; i<fruits.length; i++){
//     console.log(i,fruits[i]);
// }

// // reverse
// for(let j = fruits.length-1; j>=0; j--){
//     console.log(j,fruits[j]);

// }



//nested loop with array

//let heroes = [["ironman", "spiderman", "thor"], ["superman", "batman", "flash"]];

// for( let i = 0; i<heroes.length;i++){
//     console.log(`list ${i}`);
//     for(let j=0; j<heroes[i].length; j++){
//         console.log(j, heroes[i][j]);
// }


// }



// for(let i= 0; i<heroes.length;i++){
//     console.log(i,heroes[i],heroes[i].length);
//     for(let j = 0; j<heroes[i].length; j++){
//         console.log(`${j} ${heroes[i][j]}`);

//     }

// }



//
// let student = [["amit",75] ,["sai", 80], ["vijay", 90]];

// for(let i = 0; i<student.length; i++){
//     console.log(` info of student ${i}`);
//     for(let j = 0; j<student[i].length; j++){
//         console.log(student[i][j]);
//     }
// }


//for of loop in using arrayt and string

//which is use to collection of data type

// let fruits = ["mango", "apple", "banana","litchi","orange"];

// for(let fruit of fruits){
//     console.log(fruit);
// }

// for(let char of "hello world"){
//     console.log(char);
// }


//nested for of loop 
let heroes = [["ironman", "spiderman", "thor"], ["superman", "batman", "flash"]];

for(list of heroes){
    for(hero of list){  
    console.log(hero);  
}}