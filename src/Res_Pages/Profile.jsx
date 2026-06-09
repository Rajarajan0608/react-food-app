import React from 'react'
import chefImg from "../assets/photo_page-0001.jpg"

export default function Profile() {
  return (
    <div className="profile-container1">

      <div className="profile-card1">

        <img
          src={chefImg}
          alt="Chef Raj"
          className="chef-image"
        />
        
      <h1>Restaurant Owner</h1>

        <h2>Chef Raj</h2>

        <p>Founder of Curry Factory</p>

        <p>Experience: 5+ Years</p>
    </div>
    </div>
  )
}
