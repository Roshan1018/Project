import React from "react";
import "./Navbar.css";
import { FaSearch, FaBars } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* <img src="https://img.icons8.com/color/48/000000/ms-office.png" alt="Logo" className="logo" /> */}
        <div className="search-box">
          <input type="text" placeholder="Search" />
          <FaSearch className="search-icon" />
        </div>
        <FaBars className="menu-icon" />
      </div>

      <div className="navbar-right">
        <div className="authors">
          <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User1" />
          <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="User2" />
          <span>+1.2k Authors</span>
        </div>
        <button className="sign-in">Sign In</button>
        <button className="get-started">Get Started</button>
      </div>
    </nav>
  );
};

export default Navbar;
