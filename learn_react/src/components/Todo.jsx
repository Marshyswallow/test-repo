import React, { useState } from 'react'

function Todo() {

  const [todo,setTodo]=useState([])
  const [inputValue,setInputValue]=useState(" ")
  const handleSubmit=(e)=>{
    e.preventDefault()
    if(inputValue.trim()){
      setTodo([...todo,inputValue])
      setInputValue("")
    }
  }

  const handleChange=(e)=>{
    setInputValue(e.target.value)
  }

  return (
    <div>
      <h1>TO-DO LIST</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={inputValue} onChange={handleChange} placeholder='ADD TO DO'/>
        <button type='submit'>ADD TO DO</button>
      </form>

      <ul>
      {todo.map((todo, index) => (
        <li key={index}>{todo}</li>
      ))}


      </ul>
    </div>
  )
}

export default Todo