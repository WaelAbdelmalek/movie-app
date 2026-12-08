import React, { useEffect, useState } from "react";
import { useContext } from "react";
import Card from "../../Layout/Card";
import { WatchlistObjContext } from "../../../MovieApp";
import { ApiMovieContext } from "../../../MovieApp";
import { ApiShowContext } from "../../../MovieApp";
export default function Watchlist() {
  const { watchlist } = useContext(WatchlistObjContext);
  const allApiShow = useContext(ApiShowContext);
  const allApiMovie = useContext(ApiMovieContext);
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    console.log(watchlist);
  }, [watchlist]);
  let cat = "";
  let type = "";
  const test = () => {
    const watchMovies = [];
    watchlist.map((ele) => {
      cat = ele.category;
      type = ele.mediaType;
      if (ele.mediaType === "movie") {
        const item = allApiMovie[ele.category].find(
          (element) => element.id === ele.id,
        );
        watchMovies.push(item);
      } else if (ele.mediaType === "tv") {
        const item = allApiShow[ele.category].find(
          (element) => element.id === ele.id,
        );
        watchMovies.push(item);
      }
    });

    setMovies(watchMovies);
  };
  useEffect(() => {
    test();
  }, [watchlist]);
  const check = () => {
    if (movies.length === 0) {
      return <p>Watchlist Is Empty</p>;
    } else {
      return movies.map((ele) => (
        <Card category={cat} mediaType={type} movie={ele} key={ele.id} />
      ));
    }
  };
  return <div className="cards watchlist">{check()}</div>;
}
