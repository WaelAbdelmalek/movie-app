import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import MainNavbar from "../../Layout/MainNavbar";

import Container from "../../Layout/Container";

import Watchlist from "./Watchlist";
import Favlist from "./Favlist";
import Movies from "../movie/Movies";
import Show from "../ShowTV/Show";
import HomeLanding from "./HomeLanding";

export default function Home() {
  return (
    <div className="page">
      <MainNavbar />

      <Routes>
        <Route path="/movie/*" element={<Movies />} />
        <Route path="/tv/*" element={<Show />} />
        <Route
          path="/Watchlist"
          element={
            <Container>
              <Watchlist />
            </Container>
          }
        />
        <Route
          path="/Favorite"
          element={
            <Container>
              <Favlist />
            </Container>
          }
        />
        <Route
          path="/"
          element={
              <HomeLanding />
          }
        />
      </Routes>
    </div>
  );
}
