
// import React from "react";
// // import list from "../data/list.json"; // 👈 bas ek level upar jao
// import Cards from "./Cards";
// import {Link} from "react-router-dom";
// import { useState } from "react";
// import { useEffect } from "react";

// const Course = () => {

// const [book,setbook] = useState
// useEffect (()=>{  

// const getbooks = async()=>{
//   try {
//     axios.get("http://localhost:5000/books")
//     .then((res)=>{
//       setbook(res.data)
//     })
//   } catch (error) {
//     console.log(error);
//   }

// },[])

//   console.log(list);
//   return (
//     <>
//       <div className="max-w-screen-2xl container mx-auto px-5 md:px-20 px-4">
//         <div className="mt-20 items-center justify-center text-center">
//           <h1 className="text-2xl  md:text-4xl">
//             We're delighted to have you{" "}
//             <span className="text-pink-500">Here! :)</span>
//           </h1>
//           <p className="mt-12">
//             Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem
//             saepe nihil earum labore culpa, voluptatum fugit, nisi ducimus
//             molestias odit temporibus, incidunt fuga dolorum repellendus eaque
//             sapiente tempore cum esse assumenda! Fuga neque numquam repellat
//             similique eum veniam, fugit quas ratione tenetur cumque suscipit
//             voluptate in dolor minima dolorem quod?
//           </p>
//           <Link to="/">
//             <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 mt-6">
//               Back
//             </button>
//           </Link>
//         </div>
//         <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
//           {list.map((item, index) => (
//             <Cards item={item} key={item.id} />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Course;







import React, { useState, useEffect } from "react";
import axios from "axios";
import Cards from "./Cards";
import { Link } from "react-router-dom";

const Course = () => {
  const [books, setBooks] = useState([]); // ✅ state properly set

  useEffect(() => {
    const getBooks = async () => {
      try {
        const res = await axios.get("http://localhost:3000/books");
        console.log(res.data);
        setBooks(res.data);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    getBooks();
  }, []);

  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-5 md:px-20">
        <div className="mt-20 items-center justify-center text-center">
          <h1 className="text-2xl md:text-4xl">
            We're delighted to have you{" "}
            <span className="text-pink-500">Here! :)</span>
          </h1>
          <p className="mt-12">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
            saepe nihil earum labore culpa, voluptatum fugit, nisi ducimus
            molestias odit temporibus, incidunt fuga dolorum repellendus eaque
            sapiente tempore cum esse assumenda! Fuga neque numquam repellat
            similique eum veniam, fugit quas ratione tenetur cumque suscipit
            voluptate in dolor minima dolorem quod?
          </p>
          <Link to="/">
            <button className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 mt-6">
              Back
            </button>
          </Link>
        </div>

        {/* ✅ Books rendering */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.map((item) => (
            <Cards item={item} key={item.id || item._id} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Course;
