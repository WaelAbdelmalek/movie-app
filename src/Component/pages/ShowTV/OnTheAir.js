
import { ApiShowContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function OnTheAir() {
  let allApiShow = useContext(ApiShowContext);
  console.log("OnTheAir Show page :", allApiShow.OnTheAir);
  const OnTheAir = allApiShow.OnTheAir;
  return (
    <div className="cards AiringToday">
      {OnTheAir.map((ele) => (
        <Card category="OnTheAir" mediaType="tv"  movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
