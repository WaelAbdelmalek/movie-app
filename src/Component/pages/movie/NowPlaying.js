import { ApiMovieContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function NowPlaying() {
  let allApiMovie = useContext(ApiMovieContext);
  const NowPlaying = allApiMovie.nowPlaying;
  return (
    <div className="cards nowPlaying">
      {NowPlaying.map((ele) => (
        <Card mediaType="movie"  category="nowPlaying" movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
