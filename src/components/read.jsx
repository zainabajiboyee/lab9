import { useEffect, useState } from "react";
import axios from 'axios';
import Movies from "./movies";
import { Link } from "react-router-dom";

const Read = () => {
    const [myMovies, setMovie] = useState([]);

    useEffect(
        () => {
            //do some http client work
            axios.get('http://localhost:3000/api/movies')
                .then((response) => {
                    console.log(response.data.myArray);
                    setMovie(response.data.myArray);
                })
                .catch((error) => { console.log(error) });
        }, []
    );

    {movies.map((movie) => (
  <div key={movie.id}>
    <p>{movie.title}</p>
    <Link to={`/edit/${movie.id}`}>
      <button>Edit</button>
    </Link>
  </div>
))}

    return (
        <div>
            <h1>Hello from Read component</h1>
            <Movies myMovies={myMovies}></Movies>
        </div>
    );
}

export default Read;