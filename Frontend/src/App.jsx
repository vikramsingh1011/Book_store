// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import home from "./home/Home";
// import Course from "./Components/Course";



// const App = () => {
//   return (
//     <div className="bg-white text-black">
//     <Home/>
//     <Course/>

//     <Router>
//       <Route path="/" element={<Home/>}/>
//       <Route path="/course" element={<Course/>}/>
//     </Router>



//     </div>
//   );
// };

// export default App;





// import React from "react";
// import Home from "./home/Home";
// import Course from "./Components/Course";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// const App = () => {
//   return (
//     <div className="bg-white text-black">
//       <Router>
//         {/* <Routes> */}
//           <Route path="/" element={<Home />} />
//           <Route path="/course" element={<Course />} />
//         {/* </Routes> */}
//       </Router>
//     </div>
//   );
// };

// export default App;




import React from "react";
import Home from "./home/Home";
import Course from "./Components/Course";
import { Routes, Route } from "react-router-dom";
import Courses from "./courses/Courses";
import Signup from "./Components/Signup";

const App = () => {
  return (
   <>
    <div className="bg-white text-black dark:bg-slate-900 dark:text-white">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Courses/>} />
        <Route path="/Signup" element={<Signup/>} />
      </Routes>
    </div>
   </>
  );
};

export default App;
























