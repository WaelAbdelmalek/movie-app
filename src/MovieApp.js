import React, { use, useContext, useEffect, useState } from "react";
import axios from "axios";
import Api from "./Component/pages/main/Api";
import Header from "./Component/Layout/Header";

import Card from "./Component/Layout/Card";
import Home from "./Component/pages/main/Home";
import "./index.css";
import Footer from "./Component/Layout/Footer";
import { createContext } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import ApiDetails from "./Component/pages/main/ApiDetails";
import CheckState from "./Component/pages/main/CheckState";

export const ApiMovieContext = createContext();
export const ApiShowContext = createContext();
export const Genres = createContext();
export const WatchlistObjContext = createContext();
export const FavlistObjContext = createContext();
export const TypeCardContext = createContext();
export const ApiDetailsContext = createContext();
export const IsLoadingContext = createContext();
export const ErrorContext = createContext();

export default function MovieApp() {
  const [isLoading, setIsLoading] = useState(true);
  const [Error, setError] = useState();
  const isLoadingObj = {
    isLoading: isLoading,
    setIsLoading: setIsLoading,
  };
  const ErrorObj = {
    Error: Error,
    setError: setError,
  };
  const [allDetailsApi, setAllDetailsApi] = useState({
    details: [],
    credits: [],
    videos: [],
    images: [],
    similar: [],
    recommendations: [],
    reviews: [],
    keywords: [],
  });
  const apiDetailsObj = {
    allDetailsApi: allDetailsApi,
    setAllDetailsApi: setAllDetailsApi,
  };
  const [allApiMovie, setAllApiMovie] = useState({
    Popular: [],
    topRated: [],
    nowPlaying: [],
    upComming: [],
    trindingWeek: [],
  });
  const [allApiShow, setAllApiShow] = useState({
    Popular: [],
    TopRated: [],
    OnTheAir: [],
    AiringToday: [],
  });
  const [typeCard, setTypeCard] = useState("mainCard");
  const [watchlist, setWatchlist] = useState([]);
  const [favlist, setFavlist] = useState([]);
  const [genres, setGenres] = useState({ movie: [], show: [] });

  const ApiMovieObj = {
    allApiMovie: allApiMovie,
    setAllApiMovie: setAllApiMovie,
  };
  const ApiShowObj = {
    allApiShow: allApiShow,
    setAllApiShow: setAllApiShow,
  };
  const genresObj = {
    genres: genres,
    setGenres: setGenres,
  };
  const watchlistObj = {
    watchlist: watchlist,
    setWatchlist: setWatchlist,
  };
  const favlistObj = {
    favlist: favlist,
    setFavlist: setFavlist,
  };

  // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
  return (
    <div className="App">
      <ApiMovieContext value={allApiMovie}>
        <ApiShowContext value={allApiShow}>
          <ApiDetailsContext value={apiDetailsObj}>
            <Genres value={genres}>
              <WatchlistObjContext value={watchlistObj}>
                <FavlistObjContext value={favlistObj}>
                  <IsLoadingContext.Provider value={isLoadingObj}>
                    <ErrorContext value={ErrorObj}>
                      <Api
                        ApiMovieObj={ApiMovieObj}
                        genresObj={genresObj}
                        ApiShowObj={ApiShowObj}
                      />
                      <BrowserRouter>
                        <CheckState>
                          <Header />
                          <Home />
                          <Footer />
                        </CheckState>{" "}
                      </BrowserRouter>
                    </ErrorContext>
                  </IsLoadingContext.Provider>
                </FavlistObjContext>
              </WatchlistObjContext>
            </Genres>
          </ApiDetailsContext>
        </ApiShowContext>
      </ApiMovieContext>
    </div>
  );
}
