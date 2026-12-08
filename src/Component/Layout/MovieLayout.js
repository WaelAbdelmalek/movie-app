import { Outlet } from "react-router-dom";
import MovieNavbar from "./MovieNavbar";
export default function MovieLayout() {
  return (
    <>
      <MovieNavbar />
      <Outlet />
    </>
  );
}
