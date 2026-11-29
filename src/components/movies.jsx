// movies.jsx - shows a card for each movie
import MovieItem from './movieItem';

const Movies = (props) => {
    return props.myMovies.map(
        (movie) => {
            // _id is the MongoDB id, Reload refreshes the list after a delete
            return <MovieItem mymovie={movie} key={movie._id} Reload={props.ReloadData}></MovieItem>
        }
    );
}

export default Movies;
