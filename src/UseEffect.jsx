import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

export default function UseEffect() {
    const[users, setUsers] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=> res.json())
        .then((data)=>{
            setUsers(data);
            setLoading(false);
        })

        .catch((error)=>{
            console.log(error);
            setLoading(false);
        })
    },[])
  return (
    <div className='container'>
        <h1>User Details</h1>
        {
            loading ?(
                <h2>Loading...</h2>
            ) : (
                <div className='card-container'>
                    {
                        users.map((user)=>(
                            <div className='card' key={user.id}>
                                <h2>{user.name}</h2>
                                <p>
                                    <strong>Email:</strong>{user.email}
                                </p>
                                <p>
                                    <strong>Phone:</strong>{user.phone}
                                </p>
                                <p>
                                    <strong>Website:</strong>{user.website}
                                </p>
                            </div>
                        ))
                    }

                </div>
            )
        }
      
    </div>
  )
}
