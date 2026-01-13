const stats = {
    wins: 0,
    losses: 0,
    ties: 0
}

const choices = ["rock", "paper", "scissors"]

const getRandomChoice = () => {
    const index = Math.floor(Math.random() * choices.length)
    return choices[index];
}

const checkWinner = (player, bot) => {
    if (player === bot) return "tie"
    if (
        (player === "rock" && bot === "scissors") ||
        (player === "scissors" && bot === "paper") ||
        (player === "paper" && bot === "rock")
    ) {
        return "win";
    }
    return "loss";
}

const playRound = (prompt) => {
    let playerChoice = prompt("Pick your move: (rock, paper, scissors): ")
    .toLowerCase()
    .trim()

    if (!choices.includes(playerChoice)){
        console.log("Invalid input.  Please try again!")
        return;
    }
    const botChoice = getRandomChoice()
    const result = checkWinner(playerChoice, botChoice)
    console.log(`\nYou chose: ${playerChoice}`)
    console.log(`\nBot chose: ${botChoice}`)

    if (result === "win"){
        console.log("You won!")
        stats.wins++
    } else if (result === "loss"){
        console.log("Sorry you lost.")
        stats.losses++
    } else{
        console.log("Looks like it's a tie!")
        stats.ties++
    }
}
    const showStats = (title = "Current Stats:") => {
        const total = stats.wins + stats.losses + stats.ties
        const winRate = total === 0 ? 0 : Math.round((stats.wins / total) * 100)
        console.log(`
${title}
Games Won: ${stats.wins}
Games Lost: ${stats.losses}
Games Tied: ${stats.ties}
Total Games: ${total}
Win Rate: ${winRate}%
            `)
    }
    const getStats = () => stats;

    module.exports = {
        playRound,
        showStats,
        getStats
    }

    
