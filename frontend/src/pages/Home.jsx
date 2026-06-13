import { useEffect, useState } from "react";

const Home = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/v1/movies/all-movies")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>Movies</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((movie) => (
          <div key={movie._id}>
            <img src={movie.image} width="150" />
            <h3>{movie.name}</h3>
            <p>{movie.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;