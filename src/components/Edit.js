import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Edit() {
  const { id } = useParams();              // gets the movie id from the URL
  const navigate = useNavigate();          // to redirect after saving

  // state to hold the movie data in the form
  const [movie, setMovie] = useState({
    title: "",
    director: "",
    year: "",
    genre: "",
  });

  const [loading, setLoading] = useState(true);

  // this loads the movie data when the component mounts
  useEffect(() => {
    fetch(`http://localhost:3000/movies/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading movie:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // submit the updated movie back to the API
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch(`http://localhost:3000/movies/${id}`, {
      method: "PUT", 
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to update movie");
        }
        // go back to the read/list page
        navigate("/read");
      })
      .catch((err) => console.error("Error updating movie:", err));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Movie</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input
            name="title"
            value={movie.title}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Director: </label>
          <input
            name="director"
            value={movie.director}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Year: </label>
          <input
            name="year"
            value={movie.year}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Genre: </label>
          <input
            name="genre"
            value={movie.genre}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default Edit;
