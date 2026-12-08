import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { IsLoadingContext } from "../../../MovieApp";
import { ErrorContext } from "../../../MovieApp";
import { TMDB_API_KEY, TMDB_BASE_URL } from "../../../config/tmdb";

export default function Api({ ApiMovieObj, genresObj, ApiShowObj }) {
  const { allApiShow, setAllApiShow } = ApiShowObj;
  const { allApiMovie, setAllApiMovie } = ApiMovieObj;
  const { isLoading, setIsLoading } = useContext(IsLoadingContext);
  const { Error, setError } = useContext(ErrorContext);
  const { genres, setGenres } = genresObj;
  async function getData() {
    try {
      const [
        Popular,
        topRated,
        nowPlaying,
        upComming,
        trindingWeek,
        trindingDay,
        genresMovie,
        genresShow,
        PopularShow,
        TopRatedShow,
        OnTheAir,
        AiringToday,
      ] = await Promise.all([
        axios.get(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/trending/movie/day?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/genre/tv/list?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/tv/top_rated?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/tv/on_the_air?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/tv/airing_today?api_key=${TMDB_API_KEY}`),
      ]);

      // console.log(genres.data.genres);
      // console.log("populer:", popular.data.results);
      // console.log("topRated:", topRated.data.results);
      // console.log("nowPlaying:", nowPlaying.data.results);
      // console.log("upComing:", upComming.data.results);
      // console.log("trindingWeek:", trindingWeek.data.results);
      setGenres({
        movie: genresMovie.data.genres,
        show: genresShow.data.genres,
      });
      setAllApiShow({
        Popular: PopularShow.data.results,
        TopRated: TopRatedShow.data.results,
        OnTheAir: OnTheAir.data.results,
        AiringToday: AiringToday.data.results,
      });
      setAllApiMovie({
        Popular: Popular.data.results,
        topRated: topRated.data.results,
        nowPlaying: nowPlaying.data.results,
        upComming: upComming.data.results,
        trindingWeek: trindingWeek.data.results,
        trindingDay: trindingDay.data.results,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, []);
  return <></>;
}
