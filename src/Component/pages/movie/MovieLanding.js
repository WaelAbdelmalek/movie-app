import React from "react";
import Styles from "../main/Landing.module.css";
import { Route, Routes } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ApiMovieContext } from "../../../MovieApp";
import Container from "../../Layout/Container";
import Card from "../../Layout/Card";
export default function MovieLanding() {
  const movieApi = useContext(ApiMovieContext);
  const itemFun = (ele) => {
    const itemMovie = ele.itemMovie;
    return (
      <div className={Styles.wrapperItemMovie} key={itemMovie.id}>
        <div
          className={Styles.itemMovie}
          style={{
            backgroundImage: itemMovie.backdrop_path
              ? `url(https://image.tmdb.org/t/p/original${itemMovie.backdrop_path})`
              : "none",
          }}
        >
          <Link
            to={`/${ele.mediaType}/${ele.category}/${ele.id}`}
            className={Styles.posterLink}
          >
            <img
              className={Styles.poster}
              src={`https://image.tmdb.org/t/p/original${itemMovie.poster_path}`}
              alt="Wael"
            />
          </Link>
          <div className={Styles.details}>
            <Link
              to={`/${ele.mediaType}/${ele.category}/${ele.id}`}
              className={Styles.detailsLink}
            >
              <h4 className={Styles.name}>
                {itemMovie.name ? itemMovie.name : itemMovie.title}
              </h4>
              <span className={Styles.vote}>
                {itemMovie.vote_average > 0 ? (
                  itemMovie.vote_average.toString().slice(0, 3)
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
    movieApi.topRated.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemMovie: ele,

        category: "topRated",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.Popular.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemMovie: ele,
        category: "Popular",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.nowPlaying.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemMovie: ele,
        category: "nowPlaying",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.upComming.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemMovie: ele,
        category: "upComming",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.trindingWeek.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemMovie: ele,
        category: "trindingWeek",
        id: ele.id,
        mediaType: "movie",
      }),
    );
    movieApi.trindingDay.slice(0, 2).forEach((ele) =>
      wrapperArry.push({
        itemMovie: ele,
        category: "trindingDay",
        id: ele.id,
        mediaType: "movie",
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
  const popularMovieFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.Popular.slice(0, 10).map((ele) => (
          <Card category="Popular" mediaType="movie" movie={ele} key={ele.id} />
        ))}
      </div>
    );
  };
  const nowPlayingFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.nowPlaying.slice(0, 10).map((ele) => (
          <Card
            category="nowPlaying"
            mediaType="movie"
            movie={ele}
            key={ele.id}
          />
        ))}
      </div>
    );
  };
  const upCommingFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.upComming.slice(0, 10).map((ele) => (
          <Card
            category="upComming"
            mediaType="movie"
            movie={ele}
            key={ele.id}
          />
        ))}
      </div>
    );
  };
  const trindingWeekFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.trindingWeek.slice(0, 10).map((ele) => (
          <Card
            category="upComming"
            mediaType="movie"
            movie={ele}
            key={ele.id}
          />
        ))}
      </div>
    );
  };
  const trindingDayFun = () => {
    return (
      <div className={Styles.boxes}>
        {movieApi.trindingDay.slice(0, 10).map((ele) => (
          <Card
            category="trindingDay"
            mediaType="movie"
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
        <div className={Styles.nowPlaying}>
          <h1 className={Styles.nowPlayingHeader}>Now Playing</h1>
          {nowPlayingFun()}
        </div>
        <div className={Styles.popularMovie}>
          <h1 className={Styles.PopularMovieHeader}>Most Popular</h1>
          {popularMovieFun()}
        </div>
        <div className={Styles.trindingWeek}>
          <h1 className={Styles.trindingWeekHeader}>Trinding Week</h1>
          {trindingWeekFun()}
        </div>
        <div className={Styles.trindingDay}>
          <h1 className={Styles.trindingDayHeader}>Trinding Day</h1>
          {trindingDayFun()}
        </div>
        <div className={Styles.upComming}>
          <h1 className={Styles.upCommingHeader}>Up Comming </h1>
          {upCommingFun()}
        </div>
      </Container>
    </div>
  );
}
