import NavBar from "./components/NavBar";
import Favourite from "./pages/Favourites";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom"
import "./css/App.css"
import { MovieProvider } from "./contexts/MovieContext"

function App() {
  
  return (
    <MovieProvider>
      <div>
        <NavBar> </NavBar>
      </div>
      <main className="main-content">
        <Routes>
          <Route path = "/" element = {<HomePage />}/>
          <Route path = "/favourites" element = {<Favourite />}/>
          <Route path = "/home" element = {<HomePage />}/>
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App 