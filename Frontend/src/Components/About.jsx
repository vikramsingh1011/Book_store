

import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-2xl relative">

        {/* Multiply / Close Symbol */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-800 dark:text-white text-2xl font-bold hover:text-red-500 transition-colors"
        >
          ×
        </button>

        <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">About Us</h2>
        <p className="text-gray-700 dark:text-gray-200 mb-2">
          Welcome to Bookstore! We are passionate about connecting readers with the best books across all genres.
        </p>
        <p className="text-gray-700 dark:text-gray-200 mb-2">
          Our mission is to make reading accessible and enjoyable for everyone, providing a seamless experience from browsing to purchasing.
        </p>
        <p className="text-gray-700 dark:text-gray-200">
          Thank you for visiting us. We hope you find something you love!
        </p>
      </div>
    </div>
  );
};

export default About;

