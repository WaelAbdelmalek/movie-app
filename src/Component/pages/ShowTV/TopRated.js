import { ApiShowContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function TopRated() {
  let allApiShow = useContext(ApiShowContext);
  console.log("TopRated Show page :", allApiShow.TopRated);
  const TopRated = allApiShow.TopRated;
  return (
    <div className="cards Popular">
      {TopRated.map((ele) => (
        <Card category="TopRated" mediaType="tv" movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
