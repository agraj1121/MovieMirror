import '../css/Favourites.css'
import { useMovieContext } from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'
 
function Favourite() {
    const {favourites} = useMovieContext();

    if (favourites.length > 0) {
        return (
        <div>
            <h2 className = 'fav-heading'>Your Favourites</h2>
            <div className="movies-grid">
                {favourites.map(movie => (
                    (<MovieCard movie={movie} key = {movie.id}></MovieCard>)
                ))}
            </div>
        </div>
        );
    }

    return (
        <div className="favourites-empty">
            <h2>No Favourite Movies yet</h2>
            <p>Start adding movies to your favourites and they will appear here.</p>
        </div>
    );
}

export default Favourite;