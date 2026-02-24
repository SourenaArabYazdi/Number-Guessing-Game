const readline = require("readline");


// building an interface for iunput & output

const rl = readline.createInterface({
    input : process.stdin , 
    output : process.stdout
})





const min = 1;
const max = 30;


let secretNumber;
let attemptsLeft;



// Difficulty Config


const difficulties  = {
    easy : 7 , 
    medium : 4 , 
    hard : 1
};



// Start Game Flow

console.log("🎯 Welcome to Number Guessing Game!");
console.log("Choose difficulty:");
console.log("1) Easy (7 attempts)");
console.log("2) Medium (4 attempts)");
console.log("3) Hard (1 attempt)\n");




rl.question("Enter difficulty (easy / medium / hard): " ,(level) => {

    const difficulty  = level.toLowerCase();

    if (!difficulties[difficulty]) {
         console.log("❌ Invalid difficulty. Please restart the game.")
         rl.close();
         return;
    }



    attemptsLeft  = difficulties[difficulty];
    secretNumber = Math.floor(Math.random() * (max - min + 1)) + min;

    console.log(`\n You selected ${difficulty.toUpperCase()}`);
    console.log(`i'm thinking of a number beetwen ${min} and ${max}`)
    console.log(`You have ${attemptsLeft} attempts.\n`);

   askGuess();
})


function askGuess() {

    if (attemptsLeft === 0) {
        console.log(`❌ Game Over! The number was ${secretNumber}`);
        rl.close();
        return;
      }


      rl.question(`Enter your guess (${attemptsLeft} left): `, (input) => {
        const guess = Number(input);
    
        if (isNaN(guess)) {
          console.log("⚠️ Please enter a valid number.\n");
          return askGuess();
        }
    
        attemptsLeft--;
    
        if (guess === secretNumber) {
          console.log("🎉 Correct! You win!");
          rl.close();
        } else if (guess < secretNumber) {
          console.log("📉 Too low!\n");
          askGuess();
        } else {
          console.log("📈 Too high!\n");
          askGuess();
        }
      });


}





