import { useEffect, useState } from "react";
import axios from "axios";
import Movies from "./movies";

const Read = () => {
  // state to store movies from the API
  const [myMovies, setMovie] = useState([]);

  // function to reload movie data from the server
  const Reload = () => {
    console.log("Reloading movie data...");
    axios
      .get("http://localhost:3000/api/movies")
      .then((response) => {
        //the backend returns array, so the state is updated with response.data.myArray
        console.log(response.data.myArray);
        setMovie(response.data.myArray);
      })
      .catch((error) => {
        console.error("Error reloading data:", error);
      });
  };

  // load data on first render
  useEffect(() => {
    Reload();// Calls reload function once 
  }, []);

  return (
    <div>
      <h1>Hello from Read component</h1>
      {/* Pass movies + reload function down to Movies */}
      <Movies myMovies={myMovies} ReloadData={Reload} />
    </div>
  );
};

export default Read;
