import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Menu() {
  return (
    <div className='page'>
        <h1>Our Menu</h1>
        <p>Explore our delicious dishes.</p>

        <div className='menu-links'>
            <Link to={"starters"}>Starters</Link>
            <Link to={"maincourse"}>Main Course</Link>
            <Link to={"desserts"}>Desserts</Link>

        </div>
        <Outlet/>
      
    </div>
  )
}
