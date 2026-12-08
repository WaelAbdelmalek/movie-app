import { ApiMovieContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function TrindingDay() {

  let allApiMovie = useContext(ApiMovieContext);
  console.log("TrindingDay page :", allApiMovie.trindingDay);
  const TrindingDay = allApiMovie.trindingDay;
  return (
    <div className="cards trindingDay">
      {TrindingDay.map((ele) => (
        <Card mediaType="movie"  movie={ele} key={ele.id}  category="trindingDay" />
      ))}
    </div>
  );
}
