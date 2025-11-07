import React from 'react'

export default function Die(props) {
  const styles = props.isHeld ?  "bg-yellow-300" : "bg-white";

  return (
    <div >

        <button className={`bg-gray-100 w-15 h-15 mx-8 mt-8 text-3xl text-black text-center  rounded-4xl items-center hover:bg-cyan-400 cursor-pointer  ${styles}  `}
        onClick={props.hold } 
        >{props.value}</button>








    </div>
  )
}
