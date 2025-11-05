import React , {useState} from 'react'
import Die from './Die'
export default function Real() {
    const [dice, setDice] = useState(rollDice());
    function rollDice() {
    
         const Arr = []
         for(let i=0; i<10; i++){
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    Arr.push(randomNumber);
              }
        
           return Arr;
        }
    console.log(rollDice());
    const  diceElements= dice.map((num)=> <Die value={num} />)
    function handleClick() {
        setDice(rollDice());
    }
  return (
    <div>

        

      <div className='grid grid-cols-5 grid-rows-2 '>
            {diceElements}

        </div>

            <button className='cursor-pointer bg-black w-30 h-10 text-lg mx-70 mt-10 border-none rounded-2xl text-white hover:bg-gray-700' onClick={handleClick}>
                Roll Dice 🎲
            </button>

    </div>
  )
}
