import React from 'react'
import FilhoFuncao from './FilhoFuncao'

export const PaiFunction = () => {
    const cliqueDoFilho = () => {
        console.log('O filho clicou')
    }
  return (
    <FilhoFuncao cliqueDoFilho={cliqueDoFilho} />    
  )
}

export default PaiFunction