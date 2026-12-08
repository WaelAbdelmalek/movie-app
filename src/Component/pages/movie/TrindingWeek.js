import { ApiMovieContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function TrindingWeek() {

  let allApiMovie = useContext(ApiMovieContext);
  console.log("Popular page :", allApiMovie.trindingWeek);
  const TrindingWeek = allApiMovie.trindingWeek;
  return (
    <div className="cards trindingWeek">
      {TrindingWeek.map((ele) => (
        <Card mediaType="movie"  movie={ele} key={ele.id} category="trindingWeek" />
      ))}
    </div>
  );
}
