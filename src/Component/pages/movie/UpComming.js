import { ApiMovieContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function UpComming() {
  let allApiMovie = useContext(ApiMovieContext);
  const UpComming = allApiMovie.upComming;
  return (
    <div className="cards upComming">
      {UpComming.map((ele) => (
        <Card category="upComming" mediaType="movie"  movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
