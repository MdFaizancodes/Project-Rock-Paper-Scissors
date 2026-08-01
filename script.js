

function playGame ()
{    
let humanScore =0;
let computerScore= 0; 
function getComputerChoice()
{
    let computerChoice = Math.floor(Math.random()*3);
    switch (computerChoice) {
        case 0:
            return "Rock";
        case 1:
            return "Paper";
        case 2:
            return  "Scissors";
    }

    
}

function getHumanChoice()
{
    let humanChoice = (prompt("Enter one value: Rock, Paper, or Scissors")).toLowerCase();
    switch (humanChoice) {                                                     
        case "rock":
            return "Rock";
        case "paper":
            return "Paper";
        case "scissors":
            return  "Scissors";
        default:
            console.log("You didn't enter a valid choice or you made a spelling mistake.")
             return getHumanChoice()
    }

    
}

function playRound(computerChoice , humanChoice)
{
    if (computerChoice==="Rock" && humanChoice==="Scissors"   || computerChoice==="Paper" && humanChoice==="Rock" || computerChoice==="Scissors" && humanChoice==="Paper")
    {
        console.log(`Computer win! . ${computerChoice} beats ${humanChoice}`);
        computerScore++;
        
    }
    else if(computerChoice==="Rock" && humanChoice==="Rock" || computerChoice==="Scissors" && humanChoice==="Scissors" || computerChoice==="Paper" && humanChoice==="Paper"  )
    {
        console.log(`Draw!! Your Choice : ${humanChoice} , Computer Choice: ${computerChoice}`)
    }
    else 
        {
        console.log(`You win! . ${humanChoice} beats ${computerChoice}  `);
        humanScore++;
        
    }
  
}




    
    let round=5;
    for (let i = 0; i < round; i++) {
        playRound(getComputerChoice(),getHumanChoice())
        console.log(computerScore+","+humanScore)
        
    }

    if(computerScore>humanScore)
    {
        console.log(` Final Score: ${computerScore}, ${humanScore}  . Computer Win!🤣🤣🤣`)
    }
    else if(humanScore>computerScore)
    {
        console.log(` Final Score: ${computerScore}, ${humanScore}  . You Win!🥳🎉🎂`)
    }
    else{
        console.log(` Final Score: ${computerScore}, ${humanScore}  . Draw!!.🫩🫩🫩`)
    }
    

}


playGame ()