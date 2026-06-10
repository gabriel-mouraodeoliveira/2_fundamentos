import React from 'react'

const Button = () => {
    const handleClick = () => {
        console.log('Clicou no botão')
    }
  return (
    <div>
        <button onClick={handleClick}>Clique em mim</button>
    </div>
  )
}
export default Button;
