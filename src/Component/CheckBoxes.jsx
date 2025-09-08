import React, { useState } from 'react'


const CheckBoxes = () => {
  const [skills, setSkills] = useState([]);
  const handleSkills = (event) => {
    console.log(event.target.value, event.target.checked);
    if (event.target.checked) {
      setSkills([...skills, event.target.value])
    }
    else {
      setSkills([...skills.filter((item) => item != event.target.value)])
    }

  }
  return (
    <div>
      <h1>Selected your Skills</h1>
      <input onChange={handleSkills} type="checkbox" id="php" value="php" />
      <label htmlFor='php'>PHP</label>

      <br />
      <input onChange={handleSkills} type="checkbox" id="js" value="js" />
      <label htmlFor='js'>Js</label>
      <br />
      <input onChange={handleSkills} type="checkbox" id='react' value="react" />
      <label htmlFor='react'>React js</label>
      <br />
      <input onChange={handleSkills} type="checkbox" id='java' value="java" />java
      <label htmlFor='java' id="java">Java</label>

      <h1>{skills.toString()}</h1>

    </div>
  )
}

export default CheckBoxes
