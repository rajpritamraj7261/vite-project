import React from 'react'

const Props = ({ Student }) => {
  return (
    <div>
      <hr />
      <h1>Name: {Student.name}</h1>
      <h1>Age: {Student.age}</h1>
      <h1>Email:{Student.Addres}</h1>
    </div>
  )
}

export default Props
