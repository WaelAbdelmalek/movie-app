import React from "react";
import Styles from "./Landing.module.css";
import { Route, Routes } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ApiMovieContext, ApiShowContext } from "../../../MovieApp";
import Container from "../../Layout/Container";
import Card from "../../Layout/Card";
export default function HomeLanding() {
  const movieApi = useContext(ApiMovieContext);

  const showApi = useContext(ApiShowContext);
  const itemFun = (ele) => {
    const itemShow = ele.itemShow;
    return (
      <div className={Styles.wrapperItem} key={itemShow.id}>
        <div
          className={Styles.item}
          style={{
            backgroundImage: itemShow.backdrop_path
              ? `url(https://image.tmdb.org/t/p/original${itemShow.backdrop_path})`
              : "none",
          }}
        >
          <Link
            to={`/${ele.mediaType}/${ele.category}/${ele.id}`}
            className={Styles.posterLink}
          >
            <img
              className={Styles.poster}
              src={`https://image.tmdb.org/t/p/original${itemShow.poster_path}`}
              alt="Wael"
            />
          </Link>
          <div className={Styles.details}>
            <Link
              to={`/${ele.mediaType}/${ele.category}/${ele.id}`}
              className={Styles.detailsLink}
            >
              <h4 className={Styles.name}>
                {itemShow.name ? itemShow.name : itemShow.title}
              </h4>
              <span className={Styles.vote}>
                {itemShow.vote_average > 0 ? (
                  itemShow.vote_average.toString().slice(0, 3)
                ) : (
                  <></>
                )}
              </span>
            </Link>
          </div>
        </div>
      </div>
    );
  };
  const wrapperFun = () => {
    let wrapperArry = [];

    movieApi.Popular.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemShow: ele,
        category: "Popular",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.nowPlaying.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemShow: ele,

        category: "nowPlaying",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.upComming.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemShow: ele,

        category: "upComming",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    showApi.Popular.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemShow: ele,
        category: "Popular",
        id: ele.id,
        mediaType: "tv",
      }),
    );
    showApi.AiringToday.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemShow: ele,

        category: "AiringToday",
        id: ele.id,
        mediaType: "tv",
      }),
    );
    showApi.OnTheAir.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemShow: ele,
        category: "OnTheAir",
        id: ele.id,
        mediaType: "tv",
      }),
    );

    const uniqArray = [
      ...new Map(
        wrapperArry.map((item) => [`${item.mediaType}-${item.id}`, item]),
      ).values(),
    ];
    return uniqArray.map((ele) => itemFun(ele));
  };
  const topMovieFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.topRated.slice(0, 10).map((ele) => (
          <Card
            category="topRated"
            mediaType="movie"
            movie={ele}
            key={ele.id}
          />
        ))}
      </div>
    );
  };
  const topShowFun = () => {
    return (
      <div className={Styles.boxes}>
        {showApi.TopRated.slice(0, 10).map((ele) => (
          <Card category="TopRated" mediaType="tv" movie={ele} key={ele.id} />
        ))}
      </div>
    );
  };
  const trindingWeekFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.trindingWeek.slice(0, 10).map((ele) => (
          <Card
            category="trindingWeek"
            mediaType="tv"
            movie={ele}
            key={ele.id}
          />
        ))}
      </div>
    );
  };
  return (
    <div className={Styles.home}>
      <div className={Styles.wrapper}>{wrapperFun()}</div>
      <Container>
        <div className={Styles.topMovie}>
          <h1 className={Styles.topMovieHeader}>Top 10 Movie</h1>
          {topMovieFun()}
        </div>
        <div className={Styles.topShow}>
          <h1 className={Styles.topShowHeader}>Top 10 Show</h1>
          {topShowFun()}
        </div>
        <div className={Styles.trindingWeek}>
          <h1 className={Styles.trindingWeekHeader}>Trinding Week</h1>
          {trindingWeekFun()}
        </div>
      </Container>
    </div>
  );
}
