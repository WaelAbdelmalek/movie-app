import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../../data/img/logo/logo-light-transparent.png";
import "./MainNavbar.css";
export default function MainNavbar() {
  return (
    <nav className="mainLinks">
      <a className="mainLogoImg" href="/">
        <img className="logo" src={logo} alt="wael" />
      </a>

      <div className="links">
        <NavLink className="link" to="/">
          Home
        </NavLink>
        <NavLink className="link" to="/movie">
          Movies
        </NavLink>
        <NavLink className="link" to="tv">
          Show TV
        </NavLink>
      </div>
    </nav>
  );
}
