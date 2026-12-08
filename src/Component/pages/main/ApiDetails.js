import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ApiDetailsContext } from "../../../MovieApp";
import { IsLoadingContext } from "../../../MovieApp";
import { ErrorContext } from "../../../MovieApp";
import { TMDB_API_KEY, TMDB_BASE_URL } from "../../../config/tmdb";
export default function ApiDetails({ id, mediaType }) {
  const { allDetailsApi, setAllDetailsApi } = useContext(ApiDetailsContext);
  const { isLoading, setIsLoading } = useContext(IsLoadingContext);
  const { Error, setError } = useContext(ErrorContext);

  const movie_id = id;
  async function getDataMovie() {
    try {
      const [
        details,
        credits,
        videos,
        images,
        similar,
        recommendations,
        reviews,
        keywords,
      ] = await Promise.all([
        axios.get(`${TMDB_BASE_URL}/${mediaType}/${movie_id}?api_key=${TMDB_API_KEY}`),
        axios.get(
          `${TMDB_BASE_URL}/${mediaType}/${movie_id}/credits?api_key=${TMDB_API_KEY}`,
        ),
        axios.get(`${TMDB_BASE_URL}/${mediaType}/${movie_id}/videos?api_key=${TMDB_API_KEY}`),
        axios.get(`${TMDB_BASE_URL}/${mediaType}/${movie_id}/images?api_key=${TMDB_API_KEY}`),
        axios.get(
          `${TMDB_BASE_URL}/${mediaType}/${movie_id}/similar?api_key=${TMDB_API_KEY}`,
        ),
        axios.get(
          `${TMDB_BASE_URL}/${mediaType}/${movie_id}/recommendations?api_key=${TMDB_API_KEY}`,
        ),
        axios.get(
          `${TMDB_BASE_URL}/${mediaType}/${movie_id}/reviews?api_key=${TMDB_API_KEY}`,
        ),
        axios.get(
          `${TMDB_BASE_URL}/${mediaType}/${movie_id}/keywords?api_key=${TMDB_API_KEY}`,
        ),
      ]);
      setAllDetailsApi({
        details: details.data,
        credits: credits.data,
        videos: videos.data.results,
        images: images.data,
        similar: similar.data.results,
        recommendations: recommendations.data.results,
        reviews: reviews.data.results,
        keywords: keywords.data.keywords,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getDataMovie();
  }, [id, mediaType]);
  return <></>;
}
