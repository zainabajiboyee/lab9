import MovieItem from "./movieItem";

// Renders a list of MovieItem components
function Movies(props) {
  return (
    <>
    
      {props.myMovies.map((movie) => ( // Component that loops through all movies and renders MovieItem for each one
        <MovieItem
          mymovie={movie}
          key={movie._id}
          Reload={props.ReloadData} // pass down reload function
        />
      ))}
    </>
  );
}

export default Movies;
