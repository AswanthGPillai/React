import React, { useState } from 'react'
import './App.css'
const App = () => {
  const [count,setCount]=useState(0)

  const Increment=()=>{
    setCount(count+1)
  }

  const Decrement=()=>{
    if (count!=0)
    {
      setCount(count-1)
    }
    else
    {
      alert("You Are Reached Minimum Limit")
    }
    return
  }

  const ResetCount=()=>{
    setCount(0)
  }

  return (
    <div className='container'>
      <a href="">Home</a>
      <div className='table'>
        <div className="Count"><h2>Count</h2> <h2>{count}</h2></div>
        <div className="buttonContainer">
          <div><button className="button" onClick={Increment}>+</button></div>
          <div><button className="button" onClick={Decrement}>-</button></div>
          <div><button className="button" onClick={ResetCount}>Reset</button></div>
        </div>
      </div>
    </div>
  )
}

export default App