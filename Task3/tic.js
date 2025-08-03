const cells=document.querySelectorAll("[data-cell]");
const board=document.getElementById("game-board");
const restartButton=document.getElementById("restart-button");
const messageEl=document.getElementById("winning-message");
let isXTurn =true;
const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // Rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // Columns
  [0, 4, 8],
  [2, 4, 6], // Diagonals
];
function startGame(){
    isXTurn=true;
    cells.forEach((cell)=>{
        cell.textContent="";
        cell.classList.remove("x","o");
        cell.addEventListener("click",handleClick,{once:true});
    });
    messageEl.classList.add("hide");
}
function handleClick(e){
    const cell=e.target;
    const currentClass=isXTurn?"x":"o";
    cell.textContent=currentClass;
    if(checkWin(currentClass)){
        endGame(`${currentClass} Wins!`);
    }else if(isDraw()){
        endGame("It's a Draw!");
    }else{
        isXTurn=!isXTurn;
    }
}
function checkWin(currentClass){
    return WINNING_COMBINATIONS.some((combination)=>{
        return combination.every((index)=>{
            return cells[index].textContent===currentClass;            
        });
    });
}
function isDraw(){
    return[...cells].every((cell)=>{
        return cell.textContent==="x"||cell.textContent==="o";
    });
}
function endGame(message){
    messageEl.textContent=message;
    messageEl.classList.remove("hide");
    cells.forEach((cell)=>{
        cell.removeEventListener("click",handleClick);
    });
}
restartButton.addEventListener("click",startGame);
startGame();