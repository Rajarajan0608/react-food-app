import React,
{
  useState,
  useEffect
}
from "react";

export default function AdminMenu() {

  const [foods,
    setFoods] =
    useState([]);

  const [name,
    setName] =
    useState("");

  const [price,
    setPrice] =
    useState("");

  const [editId,
    setEditId] =
    useState(null);

  useEffect(() => {

    fetch(
      "https://jsonplaceholder.typicode.com/users"
    )
      .then((res) =>
        res.json()
      )
      .then((data) => {

        const foodData =
          data.map(
            (item) => ({
              id: item.id,
              name: item.name,
              price:
                100 +
                item.id * 10
            })
          );

        setFoods(foodData);

      });

  }, []);

  const addFood = () => {

    if (
      !name ||
      !price
    ) return;

    const newFood = {

      id:
        foods.length + 1,

      name,

      price

    };

    setFoods([
      ...foods,
      newFood
    ]);

    setName("");
    setPrice("");

  };

  const deleteFood =
    (id) => {

      setFoods(
        foods.filter(
          (food) =>
            food.id !== id
        )
      );

    };

  const editFood =
    (food) => {

      setEditId(food.id);

      setName(food.name);

      setPrice(food.price);

    };

  const updateFood =
    () => {

      const updated =
        foods.map(
          (food) =>

            food.id === editId

              ?

              {
                ...food,
                name,
                price
              }

              :

              food
        );

      setFoods(updated);

      setEditId(null);

      setName("");

      setPrice("");

    };

  return (

    <div className="page">

      <h1>
        Restaurant Admin
      </h1>

      <div className="crud-form">

        <input
          type="text"
          placeholder="Food Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(
              e.target.value
            )
          }
        />

        {
          editId ?

          <button
            onClick={
              updateFood
            }
          >
            Update
          </button>

          :

          <button
            onClick={
              addFood
            }
          >
            Add
          </button>
        }

      </div>

      <table>

        <thead>

          <tr>

            <th>ID</th>

            <th>Name</th>

            <th>Price</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {
            foods.map(
              (food) => (

                <tr
                  key={food.id}
                >

                  <td>
                    {food.id}
                  </td>

                  <td>
                    {food.name}
                  </td>

                  <td>
                    ₹{food.price}
                  </td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        editFood(
                          food
                        )
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteFood(
                          food.id
                        )
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              )
            )
          }

        </tbody>

      </table>

    </div>

  );
}