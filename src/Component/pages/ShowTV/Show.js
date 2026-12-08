import React from "react";
import Popular from "./Popular";
import TopRated from "./TopRated";
import AiringToday from "./AiringToday";
import OnTheAir from "./OnTheAir";
import { Routes, Route, BrowserRouter, Navigate } from "react-router-dom";
import Container from "../../Layout/Container";
// import ShowNavbar from "../../Layout/ShowNavbar";
import OverviewCard from "../main/OverviewCard";
import ShowLayout from "../../Layout/ShowLayout";
import ShowLanding from "./ShowLanding";
export default function Show() {
  return (
    <>
      <Routes>
        <Route element={<ShowLayout />}>
          <Route index element={<ShowLanding />} />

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
            path="AiringToday"
            element={
              <Container>
                <AiringToday />
              </Container>
            }
          />
          <Route
            path="OnTheAir"
            element={
              <Container>
                <OnTheAir />
              </Container>
            }
          />
        </Route>

        <Route
          path="/:category/:id"
          element={<OverviewCard mediaType="tv" />}
        />
      </Routes>
    </>
  );
}
