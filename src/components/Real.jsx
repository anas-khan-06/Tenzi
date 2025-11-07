import React , {useState} from 'react'
import { nanoid } from "nanoid";
import Die from './Die'
import Confetti from "react-confetti"
export default function Real() {
  const [dice, setDice] = useState(rollDice()); 
  const GameWon =  dice.every(die => die.isHeld) &&
  dice.every(die => die.value === dice[0].value)


  function hold(id){
  setDice(
      oldDice=>{
     return   oldDice.map(die=>{
          return die.id == id ?
          {...die,isHeld: !die.isHeld}:
          die
})})}
 function handleClick() {
  setDice(oldDice =>
    oldDice.map(die =>
      die.isHeld ? die : { ...die, value: Math.floor(Math.random() * 6) + 1 }
    )
  );
}
   
    function rollDice() {
    
         const Arr = []
         for(let i=0; i<10; i++){
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    
    Arr.push({
         value: randomNumber,
         isHeld: false,
        id: nanoid()
    });
             
              }
        
           return Arr;
        }
        
 
    console.log(rollDice());
    const  diceElements= dice.map((num)=>  <Die   key={num.id} 
     value={num.value}
      isHeld={num.isHeld}
      hold={()=> hold(num.id)}
      />)
    
  return (
    <div>
{GameWon && <Confetti/>}
        

      <div className='grid grid-cols-5 grid-rows-2 '>
            {diceElements}

        </div>

            <button className='cursor-pointer bg-black w-30 h-10 text-lg mx-70 mt-10 border-none rounded-2xl text-white hover:bg-gray-700' onClick={handleClick}>
                 {GameWon ? "Game Won!": "Roll Dice 🎲"}
            </button>

    </div>
  )
}
