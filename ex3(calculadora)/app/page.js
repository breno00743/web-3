"use client"
import { useState } from "react"
import Operacoes from "./componentes/operações"
import Teclado from "./componentes/teclado"

export default function Page(){

  const[valor1, setValor1] = useState(null);
  const[valor2, setValor2] = useState(null);
  const[valorOperacao, setValorOperacao] = useState(null);
  
  let resultado = null;
  if (valor1 !== null && valor2 !== null && valorOperacao !== null) {
    if (valorOperacao === '+') {
      resultado = valor1 + valor2;
    }
    else if (valorOperacao === '-') {
      resultado = valor1 - valor2;
    }
    else if (valorOperacao === '*') {
      resultado = valor1 * valor2;
    }
    else if (valorOperacao === '/') {
      if (valor2 !== 0)
        resultado = valor1 / valor2;
      else
        resultado = 'Impossível dividir por zero'
    }

  }
  return(
    <>
    <Teclado valor={valor1} setValor={setValor1}></Teclado>
    <Operacoes valor={valorOperacao} setValor={setValorOperacao}></Operacoes>
    <Teclado valor={valor2} setValor={setValor2}></Teclado>
    {
      resultado !== null ? resultado : <p>Escolha outras opções</p>
    }
    </>
  )
}