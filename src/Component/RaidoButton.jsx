import React, { useState } from 'react'

const RaidoButton = () => {
  const [gender, setGender] = useState('');
  return (
    <div>
      <h1>Radio Button</h1>
      {/* Use self-closing inputs and labels in JSX */}

      <input type="radio" onChange={(e) => setGender(e.target.value)} name="gender" id="male" value="male" />
      <label htmlFor='male'>Male</label>


      <input type="radio" onChange={(e) => setGender(e.target.value)} name="gender" id="female" value="female" checked={gender == 'female'} />
      <label htmlFor='female'>female</label>
      <h1> selected gender is:{gender}</h1>

    </div>
  )
}

export default RaidoButton
