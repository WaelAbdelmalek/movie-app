import { ApiMovieContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function Popular() {
  let allApiMovie = useContext(ApiMovieContext);
  const Popular = allApiMovie.Popular;
  console.log(Popular);
  return (
    <div className="cards Popular">
      {Popular.map((ele) => (
        <Card category="Popular" mediaType="movie" movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
