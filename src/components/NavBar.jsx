import { Link, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
    const navigate = useNavigate();

    const goHome = () => {
        navigate("/");
        window.location.reload();
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <button className="nav-link brand-btn" onClick={goHome}>
                    MovieMirror
                </button>
            </div>

            <div className="navbar-links">
                <button className="nav-link" onClick={goHome}>
                    Home
                </button>

                <Link to="/favourites" className="nav-link">
                    Favourites
                </Link>
            </div>
        </nav>
    );
}

export default NavBar;