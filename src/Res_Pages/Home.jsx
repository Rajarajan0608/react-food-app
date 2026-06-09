import React from "react";
import pizza from "../assets/pizza.png"
import briyani from "../assets/briyani.png"
import burger from "../assets/burger.png"

export default function Home() {
  return (
    <>
      <div className="hero">

        <div className="hero-content">

          <h1>Welcome To Curry Factory Restaurant</h1>
          <p>
            Experience delicious food,
            premium quality ingredients,
            and unforgettable dining experience.
          </p>
          <button>
            Order Now
          </button>
        </div>

      </div>

      <section className="special-section">

        <h2>Our Special Dishes</h2>

        <div className="special-container">

          <div className="special-card">

            <img
              src={pizza}
              alt="Pizza"
            />

            <h3>Italian Pizza</h3>

            <p>
              Loaded with cheese and fresh toppings.
            </p>

          </div>

          <div className="special-card">

            <img
              src={briyani}
              alt="Biryani"
            />

            <h3>Chicken Kabab Biryani</h3>

            <p>
               spicy kabab biryani loved by everyone.
            </p>

          </div>

          <div className="special-card">

            <img
              src={burger}
              alt="Burger"
            />

            <h3>Classic Burger</h3>

            <p>
              Crispy, juicy and full of flavor.
            </p>

          </div>

        </div>

      </section>

      <section className="testimonial-section">

        <h2>
          Customer Reviews
        </h2>

        <div className="testimonial-container">

          <div className="testimonial-card">

            ⭐⭐⭐⭐⭐

            <p>
              Amazing food and quick service.
            </p>

            <h4>
              Raj
            </h4>

          </div>

          <div className="testimonial-card">

            ⭐⭐⭐⭐⭐

            <p>
              Best Kabab Briyani.
            </p>

            <h4>
              Vijay
            </h4>

          </div>

          <div className="testimonial-card">

            ⭐⭐⭐⭐⭐

            <p>
              Found some unique taste.
            </p>

            <h4>
              Arun
            </h4>

          </div>

        </div>

      </section>
    </>
  );
}