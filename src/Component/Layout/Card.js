import React, { useContext, useRef } from "react";
import { WatchlistObjContext } from "../../MovieApp";
import { FavlistObjContext } from "../../MovieApp";
import { Link } from "react-router-dom";
import "./Card.css";
export default function Card({ movie, mediaType, category }) {
  const { watchlist, setWatchlist } = useContext(WatchlistObjContext);
  const { favlist, setFavlist } = useContext(FavlistObjContext);
  const checkRate = (movie) => {
    if (movie.vote_average === 0) {
      return <span className="dateRelase"> Releases {movie.release_date}</span>;
    } else {
      return (
        <>
          <span className="rate">
            {movie.vote_average.toString().slice(0, 3)}
          </span>
        </>
      );
    }
  };
  const addWatchlist = (movie, watchlist, setWatchlist) => {
    let item = watchlist.find((ele) => ele.id === movie.id);
    if (!item) {
      setWatchlist((prev) => [
        ...prev,
        { id: movie.id, category: category, mediaType: mediaType },
      ]);
    } else {
      setWatchlist((prev) => prev.filter((ele) => ele.id !== movie.id));
    }
  };

  const addFavlist = (movie, favlist, setFavlist) => {
    let item = favlist.find((ele) => ele.id === movie.id);
    if (!item) {
      setFavlist((prev) => [
        ...prev,
        { id: movie.id, category: category, mediaType: mediaType },
      ]);
    } else {
      setFavlist((prev) => prev.filter((ele) => ele.id !== movie.id));
    }
  };
  const isWatchlistFun = (movie) => {
    const isInWatchlist = watchlist.some((ele) => ele.id === movie.id);
    return (
      <i
        className={isInWatchlist ? "fa-solid fa-check" : "fa-solid fa-plus"}
      ></i>
    );
  };
  const isFavlistFun = (movie) => {
    const isFavlist = favlist.some((ele) => ele.id === movie.id);

    return (
      <i
        className={
          isFavlist
            ? "fa-regular fa-heart exist"
            : "fa-regular fa-heart notExist"
        }
      ></i>
    );
  };
  const checkDate = (movie) => {
    if (movie.release_date) {
      return <>{movie.release_date.slice(0, 4)}</>;
    } else if (movie.first_air_date) {
      return <>{movie.first_air_date.slice(0, 4)}</>;
    }
  };
  // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++====
  return (
    <div className="card" key={movie.id} id={movie.id}>
      <Link to={`/${mediaType}/${category}/${movie.id}`} className="imgDiv">
        <img
          className="img"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          onLoad={(e) => {
            e.currentTarget.classList.add("loaded");
          }}
        />
          <span className="placeholder"></span>
      </Link>
      <div className="content">
        <div className="rateDiv">
          {checkRate(movie)}
          <button
            onClick={() => {
              addFavlist(movie, favlist, setFavlist);
            }}
            className="favBtn"
          >
            {isFavlistFun(movie)}
          </button>
        </div>
        <Link to={`/${mediaType}/${movie.id}`} className="titleDiv">
          <span className="title"> {movie.title || movie.name}</span>

          <span className="date"> {checkDate(movie)} </span>
        </Link>
      </div>
      <button
        onClick={() => {
          addWatchlist(movie, watchlist, setWatchlist);
        }}
        className="watchlistBtn"
      >
        {isWatchlistFun(movie)} Watchlist
      </button>
      <button
        onClick={() => {
          console.log("trailer");
        }}
        className="trailerBtn"
      >
        <i className="fa-solid fa-plus"></i>
        Trailer
      </button>
    </div>
  );
}
