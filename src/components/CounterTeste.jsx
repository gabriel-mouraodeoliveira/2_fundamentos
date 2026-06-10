import React from 'react'
import { useState } from 'react'

const CounterTeste = () => {

    const [contador, setContador] = useState(0);

  return (
    <div>
      <h2>Você clicou {contador} vezes</h2>
      <button onClick={() => setContador(contador + 1)}>Acréscimo</button>
      <button onClick={() => setContador(contador - 1)}>Decréscimo</button>
    </div>
  )
}

export default CounterTeste