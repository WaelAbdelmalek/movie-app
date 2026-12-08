import React from "react";
import { NavLink } from "react-router-dom";
import "./MovieNavbar.css";
export default function Navbar() {
  return (
    <nav className="MovieNavbar">
      <span className="leftAngle">
        <i className="fa-solid fa-angle-left"></i>
      </span>
      <div className="links">
        <NavLink className="navLink" to="/movie/Popular">
          Popular
        </NavLink>
        <NavLink className="navLink" to="/movie/TopRated">
          TopRated
        </NavLink>
        <NavLink className="navLink" to="/movie/NowPlaying">
          NowPlaying
        </NavLink>
        <NavLink className="navLink" to="/movie/TrindingWeek">
          TrindingWeek
        </NavLink>
        <NavLink className="navLink" to="/movie/TrindingDay">
          TrindingDay
        </NavLink>
        <NavLink className="navLink" to="/movie/UpComming">
          UpComming
        </NavLink>
      </div>
      <span className="rightAngle">
        <i className="fa-solid fa-angle-right"></i>
      </span>
    </nav>
  );
}
