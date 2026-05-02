let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("the box is clicked!");
    if (turnO === true) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }

    box.disabled = true;
    CheckWinner();
  });
});

const CheckWinner = () => {
  for (let pattern of winPattern) {
    // console.log(pattern[0],pattern[1],pattern[2])
    // console.log(boxes[pattern[0]].innerText,
    //             boxes[pattern[1]].innerText,
    //             boxes[pattern[2]].innerText)

    let posVal1 = boxes[pattern[0]].innerText;
    let posVal2 = boxes[pattern[1]].innerText;
    let posVal3 = boxes[pattern[2]].innerText;

    if (posVal1 != "" && posVal2 != "" && posVal3 != "") {
      if (posVal1 === posVal2 && posVal2 === posVal3) {
        console.log("winner",posVal1);
        showwinner(posVal1)
      }
    }
  }
};


const showwinner = (winner) =>{
    msg.innerText = `Congratulations, ${winner} are winner!`;
    msgContainer.classList.remove("hide")
    disabledBoxes()
}

const resetgame = () => {
    turnO = true;
    enableBoxes()
    msgContainer.classList.add("hide")
}


const disabledBoxes = () => {
    for(let box of boxes) {
        box.disabled = true
    }
}


const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}


newGamebtn.addEventListener("click",resetgame)
resetBtn.addEventListener("click",resetgame)

