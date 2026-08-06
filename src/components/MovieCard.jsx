import '../css/MovieCard.css'
import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({ movie }) {

    const {isFavourite, addToFavourites, removeFromFavourites} = useMovieContext();
    const favourite = isFavourite(movie.id);


    function onFavouriteClick(e) {
        e.preventDefault();
        if (favourite) removeFromFavourites(movie.id);
        else addToFavourites(movie)
    }

    return (
        <div className = "movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}></img>
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favourite ? "active" : "" }`} onClick={onFavouriteClick}>♥</button>
                </div>
            </div>

            <div className="movie-info">
                <h3>{movie.title}</h3>
                <h5>{movie.release_date?.split("-")[0]}</h5>
            </div>
        </div>
    );
}

export default MovieCard;