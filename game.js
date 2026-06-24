const readline = require('readline');

// Set up the interface for terminal input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Generate a random number between 1 and 100
const secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

console.log("Welcome to the Number Guessing Game!");
console.log("I'm thinking of a number between 1 and 100.\n");

// Function to handle the game loop logic
function askGuess() {
    rl.question('Enter your guess: ', (input) => {
        const userGuess = parseInt(input);
        attempts++;

        // Validate if the input is a valid number
        if (isNaN(userGuess)) {
            console.log("❌ Please enter a valid whole number.\n");
            askGuess(); // Loop back
        } else if (userGuess < secretNumber) {
            console.log("📉 Too Low! Try again.\n");
            askGuess(); // Loop back
        } else if (userGuess > secretNumber) {
            console.log("📈 Too High! Try again.\n");
            askGuess(); // Loop back
        } else {
            // Correct guess!
            console.log(`\n🎉 Congratulations! You guessed the number in ${attempts} attempts!`);
            rl.close(); // Close the input stream to end the program
        }
    });
}

// Start the game loop
askGuess();
