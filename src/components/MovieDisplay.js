export default function MovieDisplay({ movie }) {
  const loaded = () => {
    // OMDB returns Response: "False" when not found
    if (movie.Response === "False") {
      return <h1>{movie.Error}</h1>;
    }

    return (
      <>
        <h1>{movie.Title}</h1>
        <h2>{movie.Genre}</h2>
        {movie.Poster && movie.Poster !== "N/A" ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <p>No poster available.</p>
        )}
        <h2>{movie.Year}</h2>
      </>
    );
  };

  const loading = () => {
    return <h1>No Movie to Display</h1>;
  };

  return movie ? loaded() : loading();
}