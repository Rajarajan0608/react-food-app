import React from "react";
import { useParams } from "react-router-dom";

import useFetchFoods
from "../Hooks/useFetchFoods";

export default function FoodDetails() {

  const { id } =
    useParams();

  const {
    foods,
    loading,
    error
  } = useFetchFoods(
    "https://fakestoreapi.com/products"
  );

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  const food =
    foods.find(
      (item) =>
        item.id === Number(id)
    );

  if (!food) {
    return (
      <h2>
        Food Not Found
      </h2>
    );
  }

  return (

    <div className="details-container">

      <div className="details-card">

        <img
          src={food.image}
          alt={food.title}
        />

        <div>

          <h1>
            {food.title}
          </h1>

          <p>
            {food.description}
          </p>

          <h2>
            ₹
            {Math.round(
              food.price * 80
            )}
          </h2>

        </div>

      </div>

    </div>

  );
}