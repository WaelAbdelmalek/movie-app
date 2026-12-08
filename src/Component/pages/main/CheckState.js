import React, { useContext } from "react";
import { IsLoadingContext } from "../../../MovieApp";
import { ErrorContext } from "../../../MovieApp";
export default function CheckState({ children }) {
  const { isLoading, setIsLoading } = useContext(IsLoadingContext);
  const { Error, setError } = useContext(ErrorContext);
  const check = () => {
    if (isLoading)
      return (
        <div className="loadingDiv">
          <span>Loading</span>
        </div>
      );
    else if (Error)
      return (
        <div className="ErrorDiv">
          {" "}
          <span>{Error}</span>
        </div>
      );
    else {
      return <>{children}</>;
    }
  };

  return <>{check()}</>;
}
