import React from 'react'

export default function FoodCard({
    image,
    name,
    price,
    description
}) {
  return (
    <div className='food-card'>
        <img src={image} alt={name}/>
        <h2>{name}</h2>
        <p>{description}</p>
        <h3>₹{price}</h3>

        <button>Order Now</button>
      
    </div>
  )
}
