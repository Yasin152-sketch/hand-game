// let userScore = 0
// let computerScore = 0

// const choices = document.querySelectorAll(".choice")
// const msg =  document.querySelector("#msg")
// const userScorepara = document.querySelector("#user-score")
// const compScorepara = document.querySelector("#computer-score")

// const genCompChoice = () => {
//     const options = ["rock","paper","scissors"]
//     const randIdx = Math.floor(Math.random() * 3)
//     return options[randIdx]
// }

// const draw = () => {
//     console.log("game is draw!")
//     msg.innerText = "game is draw!"
//     msg.style.background = "#686d72"
// }

// const ShowWinner =  (userWin)=> {
//     if(userWin) {
//         userScore++;
//         userScorepara.innerText = userScore
//         msg.innerText = "you are win!"
//         msg.style.background = "green"
//     }
//     else{
//         computerScore++;
//         compScorepara.innerText = computerScore
//         msg.innerText = "you are lose!"
//         msg.style.background = "red"
//     }
// }

// const playgame = (userChoice) => {
//     console.log("user choice = ",userChoice)

//     const computerChoice = genCompChoice();
//     console.log("computer Choice = ",computerChoice)

//     if(userChoice === computerChoice) {
//         draw()
//     }
//     else{
//         let userWin = true;
//         if(userChoice === "rock") {
//             userWin = computerChoice === "paper" ? false : true;
//         }
//         else if(userChoice === "paper") {
//             userWin = computerChoice === "scissors" ?false : true;
//         }
//         else {
//             userWin = computerChoice === "rock" ? false : true;
//         }
//         ShowWinner(userWin)
//     }

// }

// choices.forEach((choice) => {
//     choice.addEventListener("click", () => {
//         const userChoice  = choice.getAttribute("id")
//         playgame(userChoice)
//         // console.log(userChoice)
//     })
// })

let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const compScorePara = document.querySelector("#computer-score");
const userScorePara = document.querySelector("#user-score");
const restart_button = document.querySelector("#restart");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playgame(userChoice);
  });
});

const playgame = (userChoice) => {
    
    const computerChoice = genCompChoice();
  if (userChoice === computerChoice) {
    msg.innerText = "game is draw";
    msg.style.background = "#eeea01"
  } else {
    let userwin =  true
    if (userChoice == "rock") {
       userwin = computerChoice == "paper" ? false : true;
    } else if (userChoice == "paper") {
       userwin = computerChoice == "scissors" ? false : true;
    } else if (userChoice == "scissors") {
      userwin = computerChoice == "rock" ? false : true;
    }

    ShowWinner(userwin);
  }
};

const ShowWinner = (userwin) => {
  if (userwin) {
    userScore++
    msg.style.background = "green"
    userScorePara.innerText = userScore
    msg.innerText = "you are win!"
  } else {
    computerScore++
    compScorePara.innerText = computerScore
    msg.style.background = "red"
    msg.innerText = "you are lose!"
  }
};


const restart = () => {
  userScore = 0;
  computerScore = 0;
  userScorePara.innerText = userScore;
  compScorePara.innerText = computerScore
  msg.innerText = "play again";
  msg.style.background = "#686d72";
}

restart_button.addEventListener("click",restart)