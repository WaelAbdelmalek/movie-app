import React from "react";
import Popular from "./Popular";
import TopRated from "./TopRated";
import NowPlaying from "./NowPlaying";
import UpComming from "./UpComming";
import TrindingWeek from "./TrindingWeek";
import TrindingDay from "./TrindingDay";
import MovieLanding from "./MovieLanding";
import OverviewCard from "../main/OverviewCard";
import {
  Routes,
  Route,
  BrowserRouter,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Container from "../../Layout/Container";
import MovieNavbar from "../../Layout/MovieNavbar";
import MovieLayout from "../../Layout/MovieLayout";
export default function Movies() {
  return (
    <>
      <Routes>
        <Route element={<MovieLayout />}>
          <Route
            index
            element={
              
                <MovieLanding />
              
            }
          />
          <Route
            path="Popular"
            element={
              <Container>
                  <Popular />
              </Container>
            }
          />
          <Route
            path="TopRated"
            element={
              <Container>
                  <TopRated />
              </Container>
            }
          />
          <Route
            path="NowPlaying"
            element={
              <Container>
                  <NowPlaying />
              </Container>
            }
          />
          <Route
            path="UpComming"
            element={
              <Container>
                  <UpComming />
              </Container>
            }
          />
          <Route
            path="TrindingWeek"
            element={
              <Container>
                  <TrindingWeek />
              </Container>
            }
          />
          <Route
            path="TrindingDay"
            element={
              <Container>
                  <TrindingDay />
              </Container>
            }
          />
        </Route>

        <Route path="/:category/:id" element={<OverviewCard mediaType="movie" />} />
      </Routes>
    </>
  );
}
