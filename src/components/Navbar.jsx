// Navbar.js
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";


const Navbar = ({ isAuthenticated }) => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Roboto:wght@700&family=Open+Sans&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => document.head.removeChild(link);
  }, []);

  return (
    <nav
      style={{ fontFamily: "'Roboto', sans-serif" }}
      className="bg-blue-600 text-white p-4 flex justify-between items-center">

      {/*<div className="text-xl font-bold">Training Portal</div>*/}

      {/* ✅ Logo */}
      <div className="flex items-center space-x-4">
        <img src={logo} alt="App Logo" width="50" height="50" />
        <span className="text-xl font-bold">Training Portal</span>
      </div>

     
      <ul className="flex space-x-6">
        <li>
          <Link className="hover:text-gray-200" to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link className="hover:text-gray-200" to="/about">About</Link>
        </li>
        <li>
          <Link className="hover:text-gray-200" to="/register">Register</Link>
        </li>
         <li>
          <Link className="hover:text-gray-200" to="/coursepage">Courses</Link>
        </li>

      
        {isAuthenticated && (
          <>
            <li>
              <Link className="hover:text-gray-200" to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link className="hover:text-gray-200" to="/profile">Profile</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
