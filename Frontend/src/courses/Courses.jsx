import React from "react";
import Navbar from "../Components/Navbar";
import Fotter from "../Components/Fotter";
import Course from "../Components/Course";


const Courses = () => {
    // console.log(list)
  return (
    <div>
      <Navbar />
      <div className="min-h-screen pt-20">
        <Course />
      </div>
      <Fotter />
    </div>
  );
};

export default Courses;
