import {useState} from 'react'

function Exampleone() {

  const [count,setCount]=useState(()=>{
    const initialVal=10
    return initialVal;
  })

 const increment=()=>{
    setCount(count+1)
  }
  return (
    <div>
      
      <p>Count:{count}</p>
      <button onClick={increment}>Increament</button>
    </div>
  )
}

export default Exampleone