import React, { useState } from 'react'

const GetInputValue = () => {
  const [val, setValue] = useState("")
  return (
    <div>
      <h1>Get input value </h1>
      <input type='text' value={val} onChange={(event) => setValue(event.target.value)} placeholder="Enter your name"></input>
      <h1>{val}</h1>
      <button onClick={() => setValue("")}>clear All</button>
    </div >
  )
}

export default GetInputValue
