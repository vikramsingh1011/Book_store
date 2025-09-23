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

// import React from "react";
// import Home from "./home/Home";
// import Course from "./Components/Course";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Courses from "./courses/Courses";
// import Signup from "./Components/Signup";
// import toast, { Toaster } from 'react-hot-toast';
// import Login from "./Components/Login";
// import { useAuth } from "./context/Authprovider";

// const App = () => {
//   const [AuthUser] = useAuth(); // <-- context se user mila
//     console.log("AuthUser from context:", AuthUser);
//   return (
//    <>
//     <div className="bg-white text-black dark:bg-slate-900 dark:text-white">
//       <Routes>
//         <Route path="/" element={<Home />} />

//         <Route path="/course" element={AuthUser?<Courses/>:<Navigate to="/Signup"/>} />

//         <Route path="/login" element={<Login/>}/>
//         <Route path="/Signup" element={<Signup/>} />
//       </Routes>
//       <Toaster />
//     </div>
//    </>
//   );
// };

// export default App;

// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Home from "./home/Home";
// import Courses from "./courses/Courses";
// import Course from "./Components/Course";
// import Signup from "./Components/Signup";
// import Login from "./Components/Login";
// import { Toaster } from "react-hot-toast";
// import { useAuth } from "./context/AuthProvider";
// import Navbar from "./Components/Navbar";

// const App = () => {
//   const [authUser] = useAuth();

//   return (
//     <div className="bg-white text-black dark:bg-slate-900 dark:text-white">
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route
//           path="/course"
//           element={authUser ? <Courses /> : <Navigate to="/signup" />}
//         />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//       <Toaster />
//     </div>
//   );
// };

// export default App;

//final

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./home/Home";
import Courses from "./courses/Courses";
import Signup from "./components/Signup";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/Authprovider";
import Contact from "./Components/Contact.jsx";
import About from "./Components/About";

const App = () => {
  const [authUser] = useAuth();

  return (
    <>
      <div className="bg-white text-black dark:bg-slate-900 dark:text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/course"
            element={authUser ? <Courses /> : <Navigate to="/login" />}
          />
          <Route path="/login" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Toaster />
      </div>
    </>
  );
};

export default App;
