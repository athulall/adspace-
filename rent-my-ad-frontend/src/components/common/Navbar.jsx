import React from "react";
import { NavLink } from "react-router-dom";
import "../../Styles/Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">RentMyAd</div>

      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/adspaces">AdSpace</NavLink>
        </li>

        <li>
          <NavLink to="/about">About</NavLink>
        </li>

        {/* Login Dropdown */}
        <li className="dropdown">
          <span className="login">Login ▾</span>

          <ul className="dropdown-menu">
            <li>
              <NavLink to="/login-owner">AdSpace Owner</NavLink>
            </li>
            <li>
              <NavLink to="/login-advertiser">Advertiser</NavLink>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
