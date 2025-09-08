import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0);
  const [reverse, SetReverse] = useState(10);

  const userObj = {
    name: "pritam",
    user: "rajpritamraj7261@gmail.com",
    age: 17
  }
  const arr = ["ram", "Gaya", 15, "realme"];
  let path = " https://www.nylabone.com/dog101/10-intelligent-dog-breeds "
  function call() {
    alert("hello guys,,")
  }
  function sum(a, b) {
    return a + b;
  }

  function operation(a, b, op) {
    if (op == "+") {
      return a + b;
    }
    else if (op == "-") {
      return a - b;
    }
    else {
      return a * b;
    }
  }
  return (
    <div>

      <button onClick={() => setCount(count + 1)}>Count </button>
      <h1>count={count}</h1>
      <button onClick={() => SetReverse(reverse - 1)}>Count -</button>

      <h1>count={reverse - 1}</h1>
      <button onClick={call}>Sumit</button>
      <h1>{sum(10, 20)}</h1>
      <h1>{operation(10, 20, "0")}</h1>
      <h1>{name ? name : "user not found"}</h1>
      <h1>{userObj.name}</h1>
      <h1>{arr[2]}</h1>
      <img src={path} />
    </div >
  )
}

export default Counter

