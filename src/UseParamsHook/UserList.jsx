import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
export default function UserList() {
    const[users, setUsers] = useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>{
            setUsers(data);
        })
    },[]);
  return (
    <div className='container'>
        <h1>User List</h1>
        <div className='user-list'>
           {
            users.map((person)=>(
                <div className='user-card' key={person.id}>
                  <Link to={`/user/${person.id}`}>
                  {person.name}
                  </Link>
                </div>
            ))
           }
        </div>
      
    </div>
  )
}
