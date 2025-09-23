import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/Authprovider";
import Logout from "./Logout";
import { useNavigate } from "react-router-dom";
// import Login from "./Login";

const Navbar = () => {
  const [authUser] = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const element = document.documentElement;
  const [searchTerm, setSearchTerm] = useState("");
  const [sticky, setSticky] = useState(false);
  const navigate = useNavigate()

  useEffect(() => {
    // Theme apply
    if (theme === "dark") {
      element.classList.add("dark");
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  useEffect(() => {
    console.log("Search Term:", searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavItems = (
    <>
      <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
      <li><Link to="/course" className="hover:text-blue-500">Course</Link></li>
      <li><Link to="/contact" className="hover:text-blue-500">Contact</Link></li>
      <li><Link to="/about" className="hover:text-blue-500">About</Link></li>
    </>
  );

  // Sticky & theme based bg + text colors
  const navbarBg = sticky
    ? theme === "light"
      ? "bg-white shadow-md"
      : "bg-gray-800 shadow-md"
    : theme === "light"
    ? "bg-gray-100"
    : "bg-gray-900";

  const navbarText = theme === "light" ? "text-black" : "text-white";

  return (
    <div className={`min-w-full p-0 fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navbarBg} ${navbarText}`}>
      <div className="navbar flex justify-between items-center p-4">
        {/* Left - Logo */}
        <div className="flex items-center gap-4">
          <Link to="/" className={`text-2xl font-bold ${navbarText}`}>Bookstore</Link>
        </div>

        {/* Center - Nav items */}
        <ul className={`hidden lg:flex menu menu-horizontal px-1 gap-4 ${navbarText}`}>
          {NavItems}
        </ul>

        {/* Right - Search + Toggle + Auth */}
        <div className="flex items-center gap-3">
          {/* 🔍 Search bar */}
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`px-4 py-2 pl-10 rounded-md border border-gray-300
                          dark:border-gray-600 
                          focus:outline-none focus:ring-2 focus:ring-blue-500
                          w-48 md:w-64
                          ${theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"}`}
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300">
              🔍
            </span>
          </div>

          {/* 🌙 Toggle */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className={`px-3 py-2 rounded-md border ${theme === "dark" ? "bg-gray-200 text-black border-gray-400" : "bg-gray-700 text-white border-gray-400"}`}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* 👤 Auth */}
          {authUser ? (
            <>
              <span className="font-semibold">{authUser.fullName || authUser.name || "User"}</span>
              <Logout />
            </>
          ) : (
            <>
              <button
                className="px-3 py-2 bg-blue-500 rounded-md hover:bg-blue-600 duration-200"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
