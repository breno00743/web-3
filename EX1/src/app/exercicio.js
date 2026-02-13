'use client'

import { useState } from "react";


export  default  function Entrada({entrada}) {
const [volume, setVolume] = useState(0);

  const handleAumentar = () => {
    if(volume<10)
    setVolume(atual => atual + 1);
  }
  const handleDiminuir = () =>{
    if(volume>0)
    setVolume(atual => atual - 1);
  }  

  return(
    <>
     <h1>Entradas{entrada}</h1>
     <p>Volume = {volume}</p>
     <button onClick={handleAumentar} className="bg-green-600 font-black rounded py-3 px-7 ">
      +
     </button>
     <button onClick={handleDiminuir} className="bg-red-600 font-black rounded py-3 px-7">
      -
    </button>
    </>
  )
}