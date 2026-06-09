import React from 'react'
import FoodCard from '../Res_Components/FoodCard';

export default function MainCourse() {
     const foods = [

    {
      id:1,
      name:"Chicken Biryani",
      price:250,
      image:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
      description:"Traditional spicy biryani."
    },

    {
      id:2,
      name:"Butter Chicken",
      price:280,
      image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
      description:"Creamy and delicious."
    },

    {
      id:3,
      name:"Veg Fried Rice",
      price:180,
      image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b",
      description:"Fresh vegetable fried rice."
    }

  ];

  return (

    <div className="food-grid">

      {
        foods.map((food) => (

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
