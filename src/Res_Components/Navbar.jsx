import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className='navbar'>
        <h2 className='logo'>Curry Factory</h2>
        <div className='nav-links'>
            <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/contact"}>Contact</Link>
            <Link to={"/profile"}>Profile</Link>
            <Link to={"/menu"}>Menu</Link>
            <Link to={"/onlinemenu"}>Special Offers</Link>
            <Link to={"/pagination"}>Food Varaities</Link>
            {/* <Link to={"/admin"}>Admin</Link> */}
        </div>

    </nav>
  )
}
