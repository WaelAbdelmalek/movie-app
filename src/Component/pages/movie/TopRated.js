import { ApiMovieContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function TopRated() {
  
  let allApiMovie = useContext(ApiMovieContext);
  const TopRated = allApiMovie.topRated;
  return (
    <div className="cards topRated">
      {TopRated.map((ele) => (
        <Card mediaType="movie"  category="topRated"  movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
