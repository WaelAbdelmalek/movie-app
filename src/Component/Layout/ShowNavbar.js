import React from "react";
import { NavLink } from "react-router-dom";
import "./ShowNavbar.css";
export default function ShowNavbar() {
  return (
    <nav className="showNavbar">
      <span className="leftAngle">
        <i className="fa-solid fa-angle-left"></i>
      </span>
      <div className="links">
        <NavLink className="navLink" to="/tv/Popular">
          Popular
        </NavLink>
        <NavLink className="navLink" to="/tv/TopRated">
          Top Rated
        </NavLink>
        <NavLink className="navLink" to="/tv/AiringToday">
          Airing Today
        </NavLink>
        <NavLink className="navLink" to="/tv/OnTheAir">
          On The Air
        </NavLink>
      </div>
      <span className="rightAngle">
        <i className="fa-solid fa-angle-right"></i>
      </span>
    </nav>
  );
}
