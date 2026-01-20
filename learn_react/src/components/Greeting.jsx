import React from 'react'

function Greeting() {
  const message="Hello Welcome to My Website"
  const now = new Date().getTime.toLocaleString();
  return (
    <div>
      <h1>{message}</h1>
      <p>Today is:{ now}</p>
    </div>
  )
}

export default Greeting