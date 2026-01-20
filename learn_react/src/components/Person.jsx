import React from 'react'

const Personcard=(props)=>{
  return(
    <div>
      <h1>Name: {props.name}</h1>
      <p>age: {props.age}</p>
    </div>
  );
}

function Person() {
  return (
    <div>
      <Personcard name="vishal" age="22"/>
    </div>
  )
}

export default Person