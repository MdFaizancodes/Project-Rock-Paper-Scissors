

function getComputerChoice()
{
    let computerChoice = Math.round(Math.random()*2);
    switch (computerChoice) {
        case 0:
            return "Rock";
        case 1:
            return "paper";
        case 2:
            return  "Scissors";
    }

    
}

function humanScore()
{
    let humanChoice = prompt("enter one value Between Rock - Paper - Scissors").toLowerCase();
    switch (humanChoice) {
        case "rock":
            return "Rock";
        case "paper":
            return "paper";
        case "scissors":
            return  "Scissors";
        default:
            console.log("you did not pic any choice")
             return humanScore()
    }

    
}
