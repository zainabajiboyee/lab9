import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import axios from "axios";
// Component for displaying a single movie item
const MovieItem = (props) => {

    const handleDelete = (e) => {
    e.preventDefault();

    // send DELETE request to API with this movie's ID
    axios
      .delete("http://localhost:3000/api/movie/" + props.mymovie._id)
      .then(() => {
        // call Reload (passed from parent) to refresh movie list
        props.Reload();
      })
      .catch((error) => {
        console.error("Error deleting movie:", error);
      });
  };

   return (
    <div>
      <Card className="text-center">
        <Card.Body>
          {/* Movie title */}
          <Card.Title>{props.mymovie.title}</Card.Title>

          {/* Movie poster */}
          <img src={props.mymovie.poster} alt="Movie Poster" />
        </Card.Body>

        {/* Movie year */}
        <Card.Footer className="text-muted">
          {props.mymovie.year}
        </Card.Footer>

        {/* Edit button */}
        <Link
          to={"/edit/" + props.mymovie._id}
          className="btn btn-primary m-2"
        >
          Edit
        </Link>

        {/* Delete button */}
        <Button variant="danger" onClick={handleDelete}>
          Delete
        </Button>
      </Card>
    </div>
  );
};

export default MovieItem;
