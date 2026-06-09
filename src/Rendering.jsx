import React from 'react'
import { useState } from 'react'

export default function Rendering() {
const [isLoggedIn, setIsLoggedIn] = useState(false);

const users = [
{
id: 1,
name: "Kamal",
city: "Salem"
},
{
id: 2,
name: "Arun",
city: "Chennai"
},
{
id: 3,
name: "Hari",
city: "Coimbatore"
},
{
id: 4,
name: "Rahul",
city: "Madurai"
},
{
id: 5,
name: "Vijay",
city: "Erode"
}
];

function handleToggle() {
setIsLoggedIn(!isLoggedIn);
}
  return (
    
    <div>
      <h1>Conditional & List Rendering: </h1>
       <div className="login-section">
         { isLoggedIn ? ( <h2 className="success">Welcome User! You are Logged In.</h2> ) : ( <h2 className="Failed">Please Login to Continue.</h2> ) }
          <button onClick={handleToggle}> { isLoggedIn ? "Logout" : "Login" } </button> 
          </div> 
           <div className="card-container">
             { users.map((user) => ( <div className="card" key={user.id}>
                 <h2>{user.name}</h2>
                  <p>ID: {user.id}</p>
                   <p>City: {user.city}</p> 
                   </div> )) } 
                   </div>
    </div>
  )
}
