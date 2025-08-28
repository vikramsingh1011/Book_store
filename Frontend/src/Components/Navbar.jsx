import React, { useState, useEffect } from "react";
import Login from "./Login";

const Navbar = () => {
  const Navitem = (
    <>
      <li>
        <a href="/">Home</a>
      </li>
      <li>
        <a href="/course">Course</a>
      </li>
      <li>
        <a href="/Contact">Contact</a>
      </li>
      <li>
        <a href="/About">About</a>
      </li>
    </>
  );


  const [theme,settheme]=useState(localStorage.getItem("theme")?localStorage.getItem("theme"):"light");
  const element=document.documentElement;

  useEffect(()=>{
    if(theme==="dark"){
      element.classList.add("dark");
      localStorage.setItem("theme","dark");
      document.body.classList.add("dark");
    }
    else{
      element.classList.remove("dark");
      localStorage.setItem("theme","light");
      document.body.classList.remove("dark");
    }
  },[theme]);

  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handlescroll = () => {
      if (window.scrollY > 0) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handlescroll, { passive: true });
    handlescroll();

    return () => {
      window.removeEventListener("scroll", handlescroll);
    };
  }, []);

  return (
    <>
      <div
        className={`min-w-full p-0 container mx-auto dark:bg-slate-900 dark:text-white fixed top-0 left-0 right-0 z-40 ${
          sticky
            ? "sticky-navbar shadow-md bg-base-200   dark:bg-slate-600 dark:text-white duration-300 transition-all ease-in-out"
            : ""
        }`}
      >
        <div className="navbar  dark:bg-slate-900 dark:text-white ">
          {/* Left side */}
          <div className="navbar-start">
            {/* Mobile dropdown */}
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
              >
                {Navitem}
              </ul>
            </div>
            <a className="text-2xl font-bold cursor-pointer">Bookstore</a>
          </div>

          {/* Right side */}
          <div className="navbar-end space-x-3">
            {/* Desktop Nav */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">{Navitem}</ul>
            </div>

            {/* Search box */}
            <div className="hidden md:block">
              <label
                className="input px-3 py-1 bg-white rounded-md flex items-center gap-2
               focus-within:outline-none "
              >
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </g>
                </svg>

                <input
                  type="search"
                  required
                  placeholder="Search"
                  className="bg-transparent outline-none focus:outline-none
                 ring-0 focus:ring-0 border-none focus:border-none
                 appearance-none"
                />
              </label>
            </div>

            {/* Theme toggle */}
            <label className="swap swap-rotate">
              {/* hidden checkbox */}
              <input
                type="checkbox"
                className="theme-controller"
                value="synthwave"
              />

              {/* Sun icon */}
              <svg
                className="swap-off h-6 w-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                onClick={()=>{settheme(theme==="light"?"dark":"light")}}
              >
                <path d="M5.64 17l-.71.71a1 1 0 001.41 1.41l.71-.71A1 1 0 005.64 17zM5 12a1 1 0 00-1-1H3a1 1 0 000 2h1a1 1 0 001-1zm7 7a1 1 0 00-1 1v1a1 1 0 002 0v-1a1 1 0 00-1-1zm8.36-2.64a1 1 0 00-1.41 0l-.71.71a1 1 0 001.41 1.41l.71-.71a1 1 0 000-1.41zM12 5a7 7 0 100 14 7 7 0 000-14zm0 12a5 5 0 110-10 5 5 0 010 10zm0-14a1 1 0 001-1V1a1 1 0 10-2 0v1a1 1 0 001 1zm9 7h-1a1 1 0 000 2h1a1 1 0 000-2zm-9-7a1 1 0 00.71-.29l.71-.71A1 1 0 0012 2.59l-.71.71A1 1 0 0012 3zm7.07 3.05a1 1 0 000-1.41l-.71-.71a1 1 0 00-1.41 1.41l.71.71a1 1 0 001.41 0z"></path>
              </svg>

              {/* Moon icon */}
              <svg
                className="swap-on h-6 w-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              onClick={()=>{settheme(theme==="dark"?"light":"dark")}}
              >
                <path d="M21.64 13a1 1 0 00-1.05-.14A8.05 8.05 0 0117.22 13a8.15 8.15 0 01-8.14-8.14 8.59 8.59 0 01.25-2A1 1 0 008.45 2.36 10.14 10.14 0 1022 14.55a1 1 0 00-.36-1.55zM12.14 19.69A8.14 8.14 0 017.05 5.05a10.14 10.14 0 009.9 13.59 8.11 8.11 0 01-4.81.05z"></path>
              </svg>
            </label>

            {/* Login button */}
            <div>
              <a className="btn bg-black text-white px-4 py-5 cursor-pointer rounded-md hover:bg-slate-500 duration-300" onClick={()=>document.getElementById("my_modal_3").showModal()}>
                Login
              </a>
              <Login />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
