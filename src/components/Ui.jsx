import { useState } from 'react'

import useUi from '../hooks/use-Ui.jsx';
function Ui() {
   const {board,getStatusMessage,calculateWinner,resetGame,handleClick} = useUi();
   
   
  return (
    <div className='game'>
      <div className='status'>
        {getStatusMessage()}
        <button className='reset-button' onClick={resetGame}>
          Reset Game</button>
      </div>
      <div className="board">
        
        {board.map((b, index) =>{
          return(
          <button className='cell' 
          key={index}
           onClick={() => handleClick(index)}
           disabled = {b!==null}>
            {b}
          </button>
        );
        })}
      </div>
    </div>
  )
}

export default Ui
