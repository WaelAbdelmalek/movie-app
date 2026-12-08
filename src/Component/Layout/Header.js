import React from "react";
import logo from "../../data/img/logo/logo-icon-transparent.png";
import { NavLink } from "react-router-dom";
import "./Header.css";
export default function Header() {
  return (
    <div className="header">
      {/* <a href="/">
        <img className="logo" src={logo} alt="wael" />
      </a> */}
      <input
        id="searchInp"
        className="search"
        placeholder="Search"
        type="text"
      />
      <div className="features">
        <NavLink className="watchlist" to="/watchlist">
          <i className="fa-solid fa-list-ul"></i>
          <span>Watchlist</span>
        </NavLink>
        <NavLink className="favorite" to="/Favorite">
          <i className="fa-solid fa-heart"></i>
        </NavLink>
        <NavLink className="filter" to="/Filter">
          <i className="fa-solid fa-filter"></i>
        </NavLink>
      </div>

      <button className="signBtn">Sign in</button>
    </div>
  );
}
