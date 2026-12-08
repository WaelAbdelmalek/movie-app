import { ApiShowContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function AiringToday() {
  let allApiShow = useContext(ApiShowContext);
  console.log("AiringToday Show page :", allApiShow.AiringToday);
  const AiringToday = allApiShow.AiringToday;
  return (
    <div className="cards AiringToday">
      {AiringToday.map((ele) => (
        <Card category="AiringToday" mediaType="tv"  movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
