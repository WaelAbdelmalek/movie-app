import React, { useEffect, useState } from "react";
import { useContext } from "react";
import Card from "../../Layout/Card";
import { FavlistObjContext } from "../../../MovieApp";

import { ApiMovieContext } from "../../../MovieApp";
import { ApiShowContext } from "../../../MovieApp";
export default function Favlist() {
  const { favlist } = useContext(FavlistObjContext);
  const allApiShow = useContext(ApiShowContext);
  const allApiMovie = useContext(ApiMovieContext);
  const [movies, setMovies] = useState([]);
  let cat = "";
  let type = "";

  const test = () => {
    const favMovies = [];
    favlist.map((ele) => {
      cat = ele.category;
      type = ele.mediaType;
      if (ele.mediaType === "movie") {
        const item = allApiMovie[ele.category].find(
          (element) => element.id === ele.id,
        );
        favMovies.push(item);
      } else if (ele.mediaType === "tv") {
        const item = allApiShow[ele.category].find(
          (element) => element.id === ele.id,
        );
        favMovies.push(item);
      }
    });

    setMovies(favMovies);
  };
  useEffect(() => {
    test();
  }, [favlist]);
  const check = () => {
    if (movies.length === 0) {
      return <p>Favlist Is Empty</p>;
    } else {
      return movies.map((ele) => (
        <Card category={cat} mediaType={type} movie={ele} key={ele.id} />
      ));
    }
  };
  return <div className="cards favlist">{check()}</div>;
}
