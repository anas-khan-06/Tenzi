import { useState } from 'react'
import Real from './components/Real'  


function App() {
  

  return (
    <>

     <div className='rounded-2xl h-120 w-180 border-2 mx-auto mt-25 bg-gray-800'>
         <h1 className='text-white text-4xl mt-5 mx-70'>TENZIES</h1>
         <p className='text-white mx-50 mt-5'> 
          Roll until all dice are the same. 
         
          Click each die to freeze it at its current value between rolls.
         </p>
         
         <Real />

     </div>

    </>
  )
}

export default App
