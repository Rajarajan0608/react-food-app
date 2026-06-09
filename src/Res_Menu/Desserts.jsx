import React from 'react'
import FoodCard from '../Res_Components/FoodCard';

export default function Desserts() {
  const desserts = [

    {
      id:1,
      name:"Chocolate Cake",
      price:150,
      image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587",
      description:"Rich chocolate flavor."
    },

    {
      id:2,
      name:"Ice Cream",
      price:100,
      image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb",
      description:"Cold and refreshing."
    },

    // {
    //   id:3,
    //   name:"Gulab Jamun",
    //   price:80,
    //   image:"https://images.unsplash.com/photo-1601050690597-df0568f70950",
    //   description:"Traditional Indian sweet."
    // }

  ];

  return (

    <div className="food-grid">

      {
        desserts.map((food) => (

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
