import {useState} from 'react'

function Exampletwo() {
  const [randomNum,setRandom]=useState(()=>{
    const numb=Math.floor(Math.random()*100)
    return numb;
  })

  const randomGen=()=>{
    const newNumb=Math.floor(Math.random()*100)
    setRandom(newNumb)
  }
  return (
    <div>
      <h1>RandomNumber:{randomNum}</h1>
      <button onClick={randomGen}>change random number</button>
    </div>
  )
}

export default Exampletwo