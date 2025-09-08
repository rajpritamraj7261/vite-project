import React, { useState } from 'react'

const MultipleCondition = ({ name, age, email }) => {
  const [count, setCount] = useState(0);
  console.log(name);


  return (
    <div>
      <h1>Name:{name}</h1>
      <h1>Age:{age}</h1>
      <h2>Email:{email}</h2>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Counter</button>
      {
        count == 1 ? <h1>count 1</h1>
          : count == 2 ? <h1>Count 2</h1>
            : count == 3 ? <h1>count 3</h1>
              : count == 4 ? <h1>count 4</h1>
                : count == 5 ? <h1>Count 5</h1>
                  : <h1>Other condition</h1>



      }
    </div>
  )
}

export default MultipleCondition
