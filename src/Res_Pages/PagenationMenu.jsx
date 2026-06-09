import React from "react";

import {
  useSearchParams
}
from "react-router-dom";

export default function PaginationMenu() {

  const [
    searchParams,
    setSearchParams
  ] = useSearchParams();

  const currentPage =
    Number(
      searchParams.get("page")
    ) || 1;

  const itemsPerPage = 5;

  const allFoods =
    Array.from(
      { length: 20 },
      (_, i) => ({
        id: i + 1,
        name:
          `Food ${i + 1}`,
        price:
          100 + i * 10,
        category:
          "Restaurant"
      })
    );

  const totalPages =
    Math.ceil(
      allFoods.length /
      itemsPerPage
    );

  const startIndex =
    (currentPage - 1)
    * itemsPerPage;

  const endIndex =
    startIndex +
    itemsPerPage;

  const currentFoods =
    allFoods.slice(
      startIndex,
      endIndex
    );

  const goToPage =
    (pageNum) => {

      if (
        pageNum >= 1 &&
        pageNum <= totalPages
      ) {

        setSearchParams({
          page: pageNum
        });

      }

    };

  const nextPage = () => {

    if (
      currentPage <
      totalPages
    ) {

      goToPage(
        currentPage + 1
      );

    }

  };

  const prevPage = () => {

    if (
      currentPage > 1
    ) {

      goToPage(
        currentPage - 1
      );

    }

  };

  return (

    <div className="page">

      <h1>
        Food Varaities
      </h1>

      <div className="food-grid">

        {
          currentFoods.map(
            (food) => (

              <div
                key={food.id}
                className="food-card"
              >

                <h2>
                  {food.name}
                </h2>

                <h3>
                  ₹{food.price}
                </h3>

                <p >
                  Curry Factory
                </p>
                

              </div>

            )
          )
        }

      </div>

      <div className="pagination">

        <button
          onClick={prevPage}
        >
          Previous
        </button>

        {
          Array.from(
            {
              length:
              totalPages
            },
            (_, i) => i + 1
          ).map(
            (pageNum) => (

              <button
                key={pageNum}
                onClick={() =>
                  goToPage(
                    pageNum
                  )
                }
              >

                {pageNum}

              </button>

            )
          )
        }

        <button
          onClick={nextPage}
        >
          Next
        </button>

      </div>

    </div>

  );
}