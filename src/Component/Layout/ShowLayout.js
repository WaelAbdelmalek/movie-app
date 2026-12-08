import { Outlet } from "react-router-dom";
import ShowNavbar from "./ShowNavbar";
export default function MovieLayout() {
  return (
    <>
      <ShowNavbar />
      <Outlet />
    </>
  );
}