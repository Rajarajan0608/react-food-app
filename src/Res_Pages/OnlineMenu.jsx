// import React from "react";
// import { Link } from "react-router-dom";

// import useFetchFoods
// from "../Hooks/useFetchFoods";

// export default function OnlineMenu() {

//   const {
//     foods,
//     loading,
//     error
//   } = useFetchFoods(
//     "https://fakestoreapi.com/products"
//   );

//   if (loading) {
//     return <h2>Loading...</h2>;
//   }

//   if (error) {
//     return <h2>{error}</h2>;
//   }

//   return (

//     <div className="page">

//       <h1>
//         Special offers
//       </h1>

//       <div className="food-grid">

//         {
//           foods.map((food) => (

//             <div
//               className="food-card"
//               key={food.id}
//             >

//               <img
//                 src={food.image}
//                 alt={food.title}
//               />

//               <h3>
//                 {food.title}
//               </h3>

//               <p>
//                 ₹
//                 {Math.round(
//                   food.price * 80
//                 )}
//               </p>

//               <Link
//                 to={`/food/${food.id}`}
//               >

//                 <button>
//                   View 
//                 </button>

//               </Link>

//             </div>

//           ))
//         }

//       </div>

//     </div>

//   );
// }

import React from "react";
import { Link } from "react-router-dom";

import useFetchFoods from "../Hooks/useFetchFoods";

export default function OnlineMenu() {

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

  return (
    <div className="page">

      <div className="offer-header">

        <h1>Premium Fashion Collection</h1>

        <p>
          At Curry Factory Restaurant, we not only serve delicious food
          but also introduce premium branded imported products for our valued
          customers. Enjoy your favorite meals while exploring our
          exclusive collection of stylish and high-quality fashion products.
        </p>

      </div>

      <div className="food-grid">

        {foods.map((food) => (

          <div
            className="food-card"
            key={food.id}
          >

            <img
              src={food.image}
              alt={food.title}
            />

            <h3>{food.title}</h3>

            <p>
              ₹ {Math.round(food.price * 80)}
            </p>

            <Link to={`/food/${food.id}`}>

              <button>
                Explore Collection
              </button>

            </Link>

          </div>

        ))}

      </div>

    </div>
  );
}