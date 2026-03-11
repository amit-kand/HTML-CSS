const favMovie = "avatar";
let guess = prompt("guess my favarate movie :");

while((guess!= favMovie)&&(guess!="quit")){
    guess=prompt("wrong guess, try again or type quit to exit :");
}
if(guess == favMovie){
    console.log("congrats");
}
else{
    console.log("you quit")
}