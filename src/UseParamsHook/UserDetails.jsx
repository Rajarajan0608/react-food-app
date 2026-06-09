import React,{useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
export default function UserDetails() {
    const{id} = useParams();
    const[user, setUser] = useState(null);

    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res)=>res.json())
        .then((data)=>{
            setUser(data);
        })
    }, [id]);

    if(!user){
        return <h1>Loading.....</h1>
    }
  return (
    <div className='details-container'>
        <h1><span>User Details</span></h1>
        <div className='details-card'>
            <h2>{user.name}</h2>
            <p><strong>Username: </strong>{user.username}</p>
            <p><strong>Email: </strong>{user.email}</p>
            <p><strong>Phone: </strong>{user.phone}</p>
            <p><strong>Website: </strong>{user.website}</p>
            <p><strong>Company: </strong>{user.company.name}</p>
             <p>
                <strong>Address: </strong>
                {" "}
                {user.address.street},
                {" "}
                {user.address.city}
             </p>
        </div>
      
    </div>
  )
}
