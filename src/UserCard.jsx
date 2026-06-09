import React from 'react'

export default function UserCard({name, age, city}) {
  return (
    <div style={{
border: "2px solid black",
padding: "15px",
margin: "15px",
borderRadius: "10px",
backgroundColor: "#f2f2f2",
width: "250px"

    }}>
        <h3>Name:{name}</h3>
        <h3>age:{age}</h3>
        <h3>city:{city}</h3>
      
    </div>
  )
}
