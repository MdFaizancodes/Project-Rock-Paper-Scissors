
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