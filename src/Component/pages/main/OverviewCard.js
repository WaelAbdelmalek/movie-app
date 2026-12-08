import React, { useContext, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import ApiDetails from "./ApiDetails";
import { ApiDetailsContext } from "../../../MovieApp";
import { FavlistObjContext } from "../../../MovieApp";
import { WatchlistObjContext } from "../../../MovieApp";
import "./OverveiwCard.css";
import { wait } from "@testing-library/user-event/dist/utils";
import Container from "../../Layout/Container";
export default function OverviewCard({ mediaType }) {
  const { watchlist, setWatchlist } = useContext(WatchlistObjContext);
  const { favlist, setFavlist } = useContext(FavlistObjContext);

  const { id, category } = useParams();
  const { allDetailsApi } = useContext(ApiDetailsContext);
  const [
    details,
    credits,
    videos,
    images,
    similar,
    recommendations,
    reviews,
    keywords,
  ] = [
    allDetailsApi.details,
    allDetailsApi.credits,
    allDetailsApi.videos,
    allDetailsApi.images,
    allDetailsApi.similar,
    allDetailsApi.recommendations,
    allDetailsApi.reviews,
    allDetailsApi.keywords,
  ];

  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  const addGenres = () => {
    if (details.genres) {
      return details.genres.map((ele) => {
        return <span key={ele.id}>{ele.name}</span>;
      });
    }
  };

  const checkRate = () => {
    if (details.vote_average <= 0) {
      return <li className="rate">Not Relased</li>;
    } else {
      return (
        <li className="rate">
          {details.vote_average.toString().slice(0, 3)} \ 10
        </li>
      );
    }
  };
  const checkAge = () => {
    if (details.adult === false) return <li>+13pg</li>;
    else {
      return <li>+18pg</li>;
    }
  };

  const tagDetails = () => {
    const date = details.release_date || details.first_air_date;
    return (
      <ul className="tagDetails">
        <li>{date.toString().slice(0, 4)}</li>
        {checkAge()}
      </ul>
    );
  };
  const runtimeFun = () => {
    if (mediaType === "movie") {
      return <li className="runtime"> {details.runtime} min</li>;
    } else {
      return (
        <>
          <li className="episodes"> {details.number_of_episodes} Episodes</li>{" "}
          <li className="seasons"> {details.number_of_seasons} Seasons</li>
        </>
      );
    }
  };
  const addWatchlist = (id, watchlist, setWatchlist) => {
    let item = watchlist.find((ele) => ele.id === id);
    if (!item) {
      setWatchlist((prev) => [
        ...prev,
        { id: id, category: category, mediaType: mediaType },
      ]);
    } else {
      setWatchlist((prev) => prev.filter((ele) => ele.id !== id));
    }
  };
  const addFavlist = (id, favlist, setFavlist) => {
    let item = favlist.find((ele) => ele.id === id);
    if (!item) {
      setFavlist((prev) => [
        ...prev,
        { id: id, category: category, mediaType: mediaType },
      ]);
    } else {
      setFavlist((prev) => prev.filter((ele) => ele.id !== id));
    }
  };
  const isWatchlistFun = (id) => {
    const isInWatchlist = watchlist.some((ele) => ele.id === id);
    return (
      <i
        className={isInWatchlist ? "fa-solid fa-check" : "fa-solid fa-plus"}
      ></i>
    );
  };
  const isFavlistFun = (id) => {
    const isFavlist = favlist.some((ele) => ele.id === id);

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
  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  const showFun = (ele) => {
    const checkFun = () => {
      if (ele.character) {
        return <span className="character">{ele.character}</span>;
      } else {
        return <span className="job">{ele.job}</span>;
      }
    };
    return (
      <div className="box" key={ele.credit_id || ele.id}>
        <img
          className="profile"
          src={
            ele.profile_path
              ? `https://image.tmdb.org/t/p/w185${ele.profile_path}`
              : "/default-profile.png"
          }
          alt={ele.name}
        />
        <span className="name">{ele.name}</span>
        {checkFun()}
      </div>
    );
  };
  const showCast = () => {
    const cast = allDetailsApi.credits.cast;
    return cast.slice(0, 10).map((ele) => showFun(ele));
  };
  const showCrew = () => {
    const crew = allDetailsApi.credits.crew;
    return crew.slice(0, 10).map((ele) => showFun(ele));
  };
  const checkCast = () => {
    return credits.cast.length <= 0 ? (
      <p>No Cast yet</p>
    ) : (
      <div className="cast">
        <h2 className="castHeader">Top Cast</h2>
        <span className="leftAngle">
          <i className="fa-solid fa-angle-left"></i>
        </span>
        <div className="content">{showCast()}</div>
        <span className="rightAngle">
          <i className="fa-solid fa-angle-right"></i>
        </span>
      </div>
    );
  };
  const checkCrew = () => {
    return credits.crew.length <= 0 ? (
      <p>No Crew yet</p>
    ) : (
      <div className="crew">
        <h2 className="crewHeader">Top Crew</h2>
        <span className="leftAngle">
          <i className="fa-solid fa-angle-left"></i>
        </span>
        <div className="content">{showCrew()}</div>
        <span className="rightAngle">
          <i className="fa-solid fa-angle-right"></i>
        </span>
      </div>
    );
  };
  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  const [activeVidState, setActiveVidState] = useState({});
  useEffect(() => {
    const trailer =
      videos.find((ele) => ele.name === "Official Trailer") || videos[0];

    if (trailer) setActiveVidState(trailer);
  }, [videos]);

  const updateActiveVid = (id) => {
    const activeVid = videos.find((ele) => ele.id === id);
    setActiveVidState(activeVid);
  };
  const containerVideosRef = useRef(null);
  const videosRef = useRef(null);
  const allVideosRef = useRef(null);
  const [display, setDispaly] = useState(false);

  const navChange = () => {
    if (display) {
      setDispaly(false);
      containerVideosRef.current.style.left = "0";
      containerVideosRef.current.style.overflowY = "auto";
      videosRef.current.style.gridTemplateColumns = "70% minmax(0, 1fr)";

      console.log(videosRef);
    } else {
      containerVideosRef.current.style.overflowY = "hidden";
      containerVideosRef.current.style.left = "100%";
      videosRef.current.style.gridTemplateColumns = "1fr 50px";
      console.log(videosRef);
      setDispaly(true);
    }
  };

  const ShowActiveVid = (targetID) => {
    const allVid = videos.filter((ele) => ele.id !== activeVidState.id);

    return (
      <>
        <div className="activeVid">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${activeVidState.key}`}
            title={activeVidState.name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
          <h3 className="titleVideo">{activeVidState.name}</h3>
        </div>

        {videos.length > 1 && (
          <div className="allVideos" ref={allVideosRef}>
            <span onClick={navChange} className="navBtn">
              <i className="fa-solid fa-bars"></i>
            </span>
            <div className="containerVideos" ref={containerVideosRef}>
              {allVid.map((ele) => (
                <div className="video" key={ele.id}>
                  <img
                    onClick={() => updateActiveVid(ele.id)}
                    src={`https://img.youtube.com/vi/${ele.key}/hqdefault.jpg`}
                    alt={ele.name}
                  ></img>
                </div>
              ))}
            </div>
          </div>
        )}
      </>
    );
  };
  const checkVideo = () => {
    if (videos.length <= 0) {
      console.log("videos", videos);
      return (
        <>
          <div
            className={`videos ${videos.length === 1 ? "singleVideo" : "multipleVideos"}`}
            ref={videosRef}
          >
            <h2>No Videos yet</h2>
          </div>
        </>
      );
    } else {
      return (
        <>
          <div
            className={`videos ${videos.length === 1 ? "singleVideo" : "multipleVideos"}`}
            ref={videosRef}
          >
            <h2 className="videosHeader">Videos</h2>
            {activeVidState.id && ShowActiveVid(activeVidState.id)}
          </div>
        </>
      );
    }
  };
  // +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

  return (
    <>
      <ApiDetails id={id} mediaType={mediaType} />

      {!details || !details.id ? (
        <p>Loading...</p>
      ) : (
        <>
          <div
            className="overview"
            style={{
              backgroundImage: details.backdrop_path
                ? `url(https://image.tmdb.org/t/p/original${details.backdrop_path})`
                : "none",
            }}
          >
            {
              <>
                <div className="details">
                  <h2 className="title">{details.title || details.name}</h2>
                  {tagDetails()}
                  <ul className="btns">
                    <li
                      onClick={() =>
                        addWatchlist(details.id, watchlist, setWatchlist)
                      }
                      className="watchlist"
                    >
                      {isWatchlistFun(details.id)}
                      Watchlist
                    </li>

                    <li
                      onClick={() => {
                        addFavlist(details.id, favlist, setFavlist);
                      }}
                      className="favBtn"
                    >
                      {isFavlistFun(details.id)}
                    </li>
                    <li className="trailer">
                      <i className="fa-solid fa-play"></i> Trailers
                    </li>
                  </ul>
                  <h3 className="overviewHeader">Overview</h3>
                  <h4 className="overviewDetails">{details.overview}</h4>
                  <ul className="info">
                    {checkRate()}
                    {runtimeFun()}
                    <li className="genres">{addGenres()}</li>
                  </ul>
                </div>
                <div className="poster">
                  <img
                    src={`https://image.tmdb.org/t/p/w300${details.poster_path}`}
                    alt="wael"
                  />
                  <h3 className="tagline">{details.tagline}</h3>
                </div>
              </>
            }
          </div>
          <div className="moreContent">
            <Container>
              {checkCast()}
              {checkCrew()}
              {checkVideo()}
            </Container>
          </div>
        </>
      )}
    </>
  );
}
