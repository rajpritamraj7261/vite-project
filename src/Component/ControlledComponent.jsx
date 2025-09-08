import React, { useState } from 'react'

const ControlledComponent = () => {
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div>
      <h1>Controlled component</h1>
      <form action="" method='get'>
        <input type="text" value={name} onChange={(event) => { setName(event.target.value) }} placeholder='Enter Name' />
        <br /><br />
        <input type="password" value={pass} onChange={(event) => { setPass(event.target.value) }} placeholder='Enter your password' />
        <br /><br />
        <input type="text" value={email} onChange={(event) => { setEmail(event.target.value) }} placeholder='Enter Email' />
        <br /><br />
        <button type='submit'>Submit</button>
        <button onClick={() => { setEmail(""), setName(""), setPass("") }}>Clear all</button>
      </form>
      <h1>{name}</h1>
      <h2>{pass}</h2>
      <h1>{email}</h1>
    </div>
  )
}

export default ControlledComponent
