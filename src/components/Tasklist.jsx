import React from 'react'



const Tasklist = ({ tasks }) => {
    const tasksList = ({tasks}) => {
        if(tasks.length === 0) {
            return <p>Não há tarefas</p>
        }        
}
  return (
    <ul>
        {tasks.map((task) => (
            <li key={task.id}>{task.text}</li>
        ))}
    </ul>
  )
}

export default Tasklist