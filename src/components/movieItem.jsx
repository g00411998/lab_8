// movieItem.jsx - one movie card
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import axios from 'axios';

const MovieItem = (props) => {
    // Delete this movie on the server
    const handleDelete = (e) => {
        e.preventDefault();
        axios.delete('http://localhost:4000/api/movie/' + props.mymovie._id)
            .then(() => {
                props.Reload(); // refresh the list
            })
            .catch((error) => {
                console.error('Error deleting movie:', error);
            });
    };

    return (
        <div>
            <Card className="text-center">
                <Card.Body>
                    <Card.Title>{props.mymovie.title}</Card.Title>
                    <img src={props.mymovie.poster} alt={props.mymovie.title} />
                </Card.Body>
                <Card.Footer className="text-muted">
                    {props.mymovie.year}
                    <br />
                    <Button variant="danger" onClick={handleDelete}>Delete</Button>
                </Card.Footer>
            </Card>
        </div>
    );
}

export default MovieItem;
