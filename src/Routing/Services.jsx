import React from 'react'
import { Link,Outlet } from 'react-router-dom'

export default function Services() {
  return (
    <div className='page'>
      <h1>Services Page</h1>
      <strong>
        <p> 
            We provide different types of development services. Choose any service below to know more.
             </p>
             </strong>
      <div className='service-links'>
            <Link to={"Web"}>Web Development</Link>
            <Link to={"App"}>App Development</Link>
            <Link to={"UiUx"}>UiUxDesign</Link>
      </div>
      <Outlet/>
    </div>
  )
}
