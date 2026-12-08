import { ApiShowContext } from "../../../MovieApp";
import { useContext } from "react";
import Card from "../../Layout/Card";
export default function Popular() {
  let allApiShow = useContext(ApiShowContext);
  console.log("Popular Show page :", allApiShow.Popular);
  const Popular = allApiShow.Popular;
  return (
    <div className="cards Popular">
      {Popular.map((ele) => (
        <Card category="Popular" mediaType="tv"  movie={ele} key={ele.id} />
      ))}
    </div>
  );
}
