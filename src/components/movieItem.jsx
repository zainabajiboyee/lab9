import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
// Component for displaying a single movie item
const MovieItem = (props) => {
    return (
        <div>
            <Card className="text-center">

            
            
                <Card.Body>
                    <Card.Title>{props.mymovie.title}</Card.Title>
                     {/* Movie poster image */}
                    <img src={props.mymovie.poster} />
                </Card.Body>
                <Card.Footer className="text-muted">{props.mymovie.year}</Card.Footer>
                <Link to={"/edit/" + props.mymovie._id} className="btn btn-primary">
                Edit
                </Link>

            </Card>
        </div>
    );
}
export default MovieItem;
