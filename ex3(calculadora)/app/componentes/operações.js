'use client'

import { useState } from "react";

export default function Operacoes({valor, setValor}){

    const valores = ['+', '-', '*', '/'];
    
    
    const handleClicar = (v) =>{
        setValor(v);
    }

    return(
        <div className="p-2 gap-1 flex">
            {
                valores.map(p => {
                    return(
                    <button key={p} disabled={valor !== null} onClick={()=>handleClicar(p)} className="bg-red-600 hover:bg-red-700 active:bg-blue-800 text-white px-4 py-2 rounded cursor-pointer">{p}</button>
                    )
                })
            }
        <button disabled={valor === null} onClick={()=>handleClicar(null)} className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white px-4 py-2 rounded cursor-pointer">R</button>
        <h1>Valor atual = {valor}</h1>
        </div>
    )
}