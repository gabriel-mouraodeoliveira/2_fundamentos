import React from 'react'
import { useState } from 'react'

const Form = () => {

    const [value, setValue] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault()

        console.log("Formulário enviado: ", value);
    }



  return (
    <form onSubmit={handleSubmit}>
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} 
        placeholder="preencha o campo"></input>
        <button type="submit">Enviar</button>
    </form>
  )
}

export default Form