import React from 'react'
import FoodCard from '../Res_Components/FoodCard'

export default function Starters() {
    const starters =[
         {
      id:1,
      name:"Veg Spring Roll",
      price:120,
      image:"https://images.unsplash.com/photo-1544025162-d76694265947",
      description:"Crispy and tasty rolls."
    },

    {
      id:2,
      name:"Paneer Tikka",
      price:180,
      image:"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
      description:"Spicy grilled paneer cubes."
    },

    {
      id:3,
      name:"French Fries",
      price:90,
      image:"https://images.unsplash.com/photo-1576107232684-1279f390859f",
      description:"Hot and crispy fries."
    }
    ]
  return (
    <div className='food-grid'>
        {
            starters.map((food)=>(
                <FoodCard
                key={food.id}
                image={food.image}
                name={food.name}
                price={food.price}
                description={food.description}
                />
            ))
        }
      
    </div>
  )
}
