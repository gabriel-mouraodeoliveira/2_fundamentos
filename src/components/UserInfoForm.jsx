import React from 'react'
import { useState } from 'react'

export const UserInfoForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (event) => {

        event.preventDefault()

    }
 

  return (
  <form onSubmit={handleSubmit}>
    <input type="text" value={name} 
    onChange={(e) => setName(e.target.value)} 
    placeholder='Digite o seu nome'></input>

    <input type="email" value={email} 
    onChange={(e) => setEmail(e.target.value)} 
    placeholder='Digite o seu email'></input>
    <button type="submit">Enviar</button>
  </form> 
  );
}

export default UserInfoForm;
