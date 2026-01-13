const prompt = require("prompt-sync")()
const {playRound, showStats, getStats} = require("./game")
const startMenu = () => {
    let running = true;

    while (running){
        console.log(`
Menu:
1. Play a Round
2. View Stats 
3. Leave
        `)
        const choice = prompt("Choose an action (1-3): ").trim()
        
        if (choice === "1"){
            playRound(prompt);
        } else if (choice === "2"){
            showStats()
        } else if (choice === "3") {
            showStats("Final Stats:")
            console.log("Hope you had fun!")
            running = false;
        } else {
            console.log("Invalid input. Please type the number 1, 2, or 3.")
        }
    }
}

module.exports = {startMenu}