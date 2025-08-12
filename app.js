
function startGame(){
    let max = parseInt(prompt("Enter the Max. Number"));

while (isNaN(max) || max<=0){
    max = parseInt(prompt("Invalid input . please enter a valid postive number:"));
}

const random = Math.floor(Math.random()*max)+1;
const maxAttempts = 5;
let attempts = 0;
let guess = prompt(`Guess the number(1 to ${max})-You have${maxAttempts}attempts`);


while(attempts < maxAttempts){
    if(guess == "quit"){
        console.log("user quit");
        return;
    }
    const guessNum = parseInt(guess);
    if (isNaN(guessNum)){
        guess = prompt("Invalid guess! Please enter a valid number or type 'quit' to exit:");
        continue;
    }
    attempts++;

    if(guessNum == random){
        console.log(`Guessed right in ${attempts} attempt(s)! congrats!! 🎉`);
        return;
    }
    else if ( guessNum < random ) {
        if(attempts < maxAttempts){
        guess = prompt(`Too low! You have  ${maxAttempts - attempts}  attempts  left.`);
        }
    } else {
       if(attempts < maxAttempts){
        guess = prompt(`Too high! You have  ${maxAttempts - attempts}  attempts  left.`);
       }
    }
}
console.log(`Game Over! You used all ${maxAttempts} attempts.the number was ${random}.`);
}
let playAgain = "yes";
while(playAgain =="yes")
    {
     startGame(); //dobbara cll kr ske poora code ek block mai ajata h readability aur debugging easy hojata h .S
     playAgain = prompt("Do you want to play again? ( yes/no)").toLowerCase();
     }

console.log("thanks for playing!👋");