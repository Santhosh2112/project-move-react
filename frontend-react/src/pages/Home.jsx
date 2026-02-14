import MovieCard from "../components/MovieCard"
import { useState } from "react"
import "../css/Home.css"

function Home() {
    const [ searchQuery, setSearchQuery ] = useState("");
    const movies = [
        { id: 1, title: "Baahubali", release_date: "2015" },
        { id: 2, title: "Avataar", release_date: "2009" },
        { id: 3, title: "Kantaara", release_date: "2024" }
    ]

    const handleSearch = (e) => {
        e.preventDefault();
        alert(searchQuery);
    }

    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input type="text" placeholder="Search for movies..." 
            className="search-input" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn">Search</button>
        </form>
        <div className="movies-grid">
            {movies.map((movieObj) => (<MovieCard movie={movieObj} key={movieObj.id} />
                ))}
        </div>
    </div>
} 

export default Home;