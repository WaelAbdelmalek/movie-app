import React, { useRef, useState } from "react";
import Styles from "./Footer.module.css";
import logo from "../../data/img/logo/logo-dark-transparent.png";
export default function Footer() {
  const moveListRef = useRef(null);
  const showListRef = useRef(null);
  const [movieState, setMovieState] = useState(false);
  const [showState, setShowState] = useState(false);
  const movieClickHandler = () => {
    if (movieState) {
      moveListRef.current.style.display = "none";
      setMovieState(false);
    } else {
      setMovieState(true);
      moveListRef.current.style.display = "block";
    }
  };
  const showClickHandler = () => {
    if (showState) {
      showListRef.current.style.display = "none";
      setShowState(false);
    } else {
      setShowState(true);
      showListRef.current.style.display = "block";
    }
  };
  return (
    <footer className={Styles.footer}>
      <div className={Styles.logo}>
        <img src={logo} alt="Wael Movies" />
      </div>
      {/* <div className={Styles.explore}>
        <p>Discover movies and TV shows. Explore your next favorite story.</p>
      </div> */}
      <div className={Styles.colmuns}>
        <div className={Styles.colmun}>
          <h4 className={Styles.socialHeader}>Social Media</h4>
          <ul className={Styles.social}>
            <li>
              <a
                className={Styles.facebook}
                href="https://www.facebook.com/"
              >
                <i className="fa-brands fa-facebook"> </i> <span>Facebook</span>
              </a>
            </li>
            <li>
              <a
                className={Styles.twitter}
                href="https://x.com/"
              >
                <i className="fa-brands fa-x-twitter"></i> <span>Twitter</span>
              </a>
            </li>
            <li>
              <a
                className={Styles.youtube}
                href="https://www.youtube.com/"
              >
                <i className="fa-brands fa-youtube"></i> <span>Youtube</span>
              </a>
            </li>
            <li>
              <a
                className={Styles.linkedIn}
                href="https://www.linkedin.com/"
              >
                <i className="fa-brands fa-linkedin-in"></i>{" "}
                <span>Linked In</span>
              </a>
            </li>
          </ul>
        </div>
        <div className={Styles.colmun}>
          <h4 className={Styles.menuHeader}>Menu</h4>
          <ul className={Styles.menu}>
            <li>
              <a href="Wael.com">Home</a>
            </li>
            <li>
              <a href="Wael.com">Services</a>
            </li>
            <li>
              <a href="Wael.com">About Us</a>
            </li>
            <li>
              <a href="Wael.com">Contact</a>
            </li>
            <li>
              <a href="Wael.com">Watchlist</a>
            </li>
            <li>
              <a href="Wael.com">Favorites</a>
            </li>
          </ul>
        </div>
        <div className={Styles.colmun,Styles.colmunNavigation}>
          <h4 className={Styles.navigationHeader}>Navigation</h4>
          <div className={Styles.navigation}>
            <div className={Styles.show}>
              <button onClick={showClickHandler} className={Styles.showBtn}>
                Show
              </button>
              <div className={Styles.shownavigation} ref={showListRef}>
                <ul className={Styles.showList}>
                  <li>
                    <a href="wael.com">Populer</a>
                  </li>

                  <li>
                    <a href="wael.com">Top Rated</a>
                  </li>
                  <li>
                    <a href="wael.com">Airing Today</a>
                  </li>
                  <li>
                    <a href="wael.com">On The Air</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className={Styles.movie}>
              <button onClick={movieClickHandler} className={Styles.movieBtn}>
                movie
              </button>
              <div className={Styles.movienavigation} ref={moveListRef}>
                <ul className={Styles.movieList}>
                  <li>
                    <a href="wael.com">Populer</a>
                  </li>
                  <li>
                    <a href="wael.com">Top Rated</a>
                  </li>
                  <li>
                    <a href="wael.com">NowPlaying</a>
                  </li>
                  <li>
                    <a href="wael.com">Trinding Week</a>
                  </li>
                  <li>
                    <a href="wael.com">Trindin Day</a>
                  </li>
                  <li>
                    <a href="wael.com">Up Comming</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr />
      <div className={Styles.copyRight}>
        <p>© 2026 Wael Movies. All rights reserved.</p>
      </div>
    </footer>
  );
}
