
let humanScore =0;
let computerScore= 0; 
let maxScore =5;


const  inputButtons=document.querySelector(".buttonContainer");
const result=document.querySelector(".result");
const scoreDisplay=document.querySelector(".scoreDisplay");
inputButtons.addEventListener("click",(e)=>{
    const humanChoice=(e.target).value;
    playRound(getComputerChoice(),humanChoice)

})


 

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



function playRound(computerChoice , humanChoice)
{
    if (computerChoice==="Rock" && humanChoice==="Scissors"   || computerChoice==="Paper" && humanChoice==="Rock" || computerChoice==="Scissors" && humanChoice==="Paper")
    {
      result.textContent  =`Computer win! . ${computerChoice} beats ${humanChoice}`;
        computerScore++;
        
    }
    else if(computerChoice==="Rock" && humanChoice==="Rock" || computerChoice==="Scissors" && humanChoice==="Scissors" || computerChoice==="Paper" && humanChoice==="Paper"  )
    {
        result.textContent  =`Draw!! Your Choice : ${humanChoice} , Computer Choice: ${computerChoice}`;
    }
    else 
        {
        result.textContent  =`You win! . ${humanChoice} beats ${computerChoice}  `;
        humanScore++;
        
    }
 
      if(computerScore===maxScore)
      {
        scoreDisplay.textContent=` Final Score: ${computerScore}, ${humanScore}  . Computer Win!🤣🤣🤣`;
        result.textContent=`Game over `;
        humanScore =0;
        computerScore= 0;

        

      }
    else if(humanScore===maxScore)
      {
        scoreDisplay.textContent=` Final Score: ${computerScore}, ${humanScore}  . You Win!🥳🎉🎂`;
        result.textContent=`Game over `;
        humanScore =0;
        computerScore= 0;

      }
      else{
        scoreDisplay.textContent=`Current score  computer:${computerScore}, you:${humanScore} `;
      }
    
    
}
  





