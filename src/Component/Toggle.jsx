import React, { useState } from 'react'
import User from './User';

const Toggle = () => {
  const [display, setDisplay] = useState(true);

  return (
    <div>
      {

        // display ? <h1>Pritam kumar</h1> : <h1>not any name</h1>
        display ? <User /> : <h1>Null</h1>
      }
      <button onClick={() => setDisplay(!display)}>Toggle</button>
    </div>
  )
}

export default Toggle
