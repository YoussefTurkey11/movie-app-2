import { useEffect, useState } from "react";
import MovieCard from "../components/shared/MovieCard";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/movie/popular`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
              accept: "application/json",
            },
          },
        );
        if (!res.ok) throw new Error("Can not fetch API");
        const data = await res.json();
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  if (loading) return <p>loading...</p>;
  if (error) return <p>Error = {error}</p>;

  return (
    <main>
      <h1>Movies Poplure</h1>

      {movies && movies.map((mov) => <MovieCard key={mov.id} movie={mov} />)}
    </main>
  );
};

export default Home;
