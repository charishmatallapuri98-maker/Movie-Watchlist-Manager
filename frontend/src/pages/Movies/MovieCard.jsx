import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const addToWatchlist = () => {
    const watchlist =
      JSON.parse(localStorage.getItem("watchlist")) || [];

    const exists = watchlist.find((item) => item._id === movie._id);

    if (!exists) {
      watchlist.push(movie);
      localStorage.setItem(
        "watchlist",
        JSON.stringify(watchlist)
      );
      alert("Added to Watchlist");
    } else {
      alert("Movie already in Watchlist");
    }
  };

  return (
    <div className="relative group m-[2rem]">
      <Link to={`/movies/${movie._id}`}>
        <img
          src={movie.image}
          alt={movie.name}
          className="w-[20rem] h-[20rem] rounded m-0 p-0 transition duration-300 ease-in-out transform group-hover:opacity-50"
        />
      </Link>

      <p className="absolute top-[85%] left-[2rem] right-0 bottom-0 opacity-0 transition duration-300 ease-in-out group-hover:opacity-100">
        {movie.name}
      </p>

      <button
        onClick={addToWatchlist}
        className="mt-2 bg-red-600 text-white px-4 py-2 rounded"
      >
        Add to Watchlist
      </button>
    </div>
  );
};

export default MovieCard;