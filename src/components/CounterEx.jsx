import React from 'react'
import { useState } from 'react'


const CounterEx = () => {

    const [count, setCounter] = useState(1);


  return (
    <div>
        <h1>Você clicou {count} vezes</h1>
        <button onClick={() => setCounter(count + 1)}>Contador</button>
    </div>
  )
}

export default CounterEx