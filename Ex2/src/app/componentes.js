'use client'

import { useState } from "react";


export  default  function Entrada({entrada}) {
const [volume, setVolume] = useState(0);
const [Energia, setEnergia] = useState(0);
const [interruptor, setEstado] = useState(0);
    
  

  const handleLiga = () => {
    if(interruptor)
        setEstado(false)
    else 
        setEstado(true)
}
  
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
     <button disabled={!interruptor} onClick={handleAumentar} className="bg-green-600 font-black rounded py-3 px-7">
      +
     </button>
     <button disabled={!interruptor} onClick={handleDiminuir} className="bg-red-600 font-black rounded py-3 px-7">
      -
    </button>
    {
        volume === 10 ? <p className="font-bold text-red-600">Volume Máximo</p> : null
    }
    {
        volume === 0 ? <p className="font-bold text-yellow-600">Volume Mudo</p> : null
    }
    <h2>Botao de Energia {entrada}</h2>
    <button onClick={handleLiga} className="bg-gray-600 font-black rounded py-3 px-7 ">
      {
         interruptor === false ? <p className="font-bold text-green-700">LIGAR</p> :  <p className="font-bold text-red-700">DESLIGAR</p>
           
      }
     </button>

    </>
  )
}
