import React from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import axios from "axios";

import Slider from "react-slick";

// import list from "../data/list.json"
import Cards from "./Cards";
import { useState } from "react";
import { useEffect } from "react";

const Freebook = () => {
    const [books, setBooks] = useState([]); // ✅ state properly set

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get("http://localhost:3000/books");
        console.log(res.data);
        const data = res.data.filter((data)=>data.category==="free")
       console.log( setBooks(data))

      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    getBooks();
  }, []);

// const data = list.filter((data)=>data.category==="free")
// console.log(filterdata)

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Course</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi
            tempore earum deleniti veniam et veritatis totam beatae, iste
            corrupti? Rerum inventore ipsum alias?
          </p>
        </div>
      
      <div>
        <Slider {...settings}>
          {books.map((item)=>(
            <Cards item={item} key={item.id}/>
          ))}
        </Slider>
      </div>
      </div>
    </>
  );
};

export default Freebook;
