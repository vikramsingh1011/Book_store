

import React from "react";

const Banner = () => {
  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10 mt-16">
      {/* Left Section */}
      <div className="left order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-32">
        <div className="space-y-12">
          <h1 className="text-4xl font-bold">
            Hello, welcome here to learn something{" "}
            <span className="text-pink-500">new everyday!!!</span>
          </h1>
          <p className="text-xl font-semibold">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
            rerum unde a ratione eum suscipit, quisquam id nemo at, sapiente
            totam magni veritatis, maiores doloribus.
          </p>

          {/* Email Input */}
          <label className="input w-50px bg-white border border-black rounded-md flex items-center gap-2 px-2 py-1 focus-within:ring-2 focus-within:ring-pink-400">
            <input
              className="bg-white outline-none w-full"
              type="email"
              placeholder="Email"
              required
            />
          </label>
        </div>

        <button className="btn btn-secondary mt-6">Secondary</button>
      </div>

      {/* Right Section */}
      <div className="right order-1 w-full md:w-1/2 flex justify-center items-center">
        <img src="/banner.jpg" className="w-92 h-92 object-cover rounded-lg" alt="banner" />
      </div>
    </div>
  );
};

export default Banner;
