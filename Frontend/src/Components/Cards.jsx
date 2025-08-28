

import React from "react";

function Cards({ item }) {

    const { id, title, price, category, image, name } = item;
    console.log()

  return (
    <>
      <div className="mt-10 mb-10">
        <div className="card w-96 bg-base-100 shadow-xl hover:scale-105 duration-200  dark:bg-slate-900 dark:text-white dark:border">
        <figure>
          <img src={image}/>
        </figure>
        <div className="card-body ">
          <h2 className="card-title">
            {name}
            <div className="badge badge-secondary">{category}</div>
          </h2>
          <p>{title}</p>
          <div className="card-actions justify-between">
            <div className="badge badge-outline">${price}</div>
            <div className="badge badge-outline hover:bg-pink-500 px-2 py-1 border-black duration-200 hover:text-white">Buy Now</div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Cards;
