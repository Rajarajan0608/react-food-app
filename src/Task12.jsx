import React,{useState} from 'react'

export default function Task12() {
  const[board, setBoard] = useState([
    "", "", "",
    "", "", "",
    "", "", ""
  ]);
  const[player, setPlayer]=useState("X");
const handleClick = (index)=>{
  if(board[index] !=="") {
    return;
  }
  const newBoard = [...board];
  newBoard[index] = player;
  setBoard(newBoard);
  setPlayer(player === "X" ? "O" : "X");
}

const handleReset = ()=>{
  setBoard([
     "", "", "",
    "", "", "",
    "", "", ""
  ]);
  setPlayer("X")
}
  return (
    <div className='container'>
      <h1>Tic Tac Toe </h1>
      <h2><span>current Player: </span>{player}</h2>
      <div className='board'>
        {
         board.map((item, index)=> (
          <div className='cell'
               key={index}
               onClick={()=>handleClick(index)}
               >
              {item}
          </div>
         )) 
        } 
      </div>
      
      <button onClick={handleReset}>Reset Game</button>
    </div>
  )
}
