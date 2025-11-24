// Edit.js

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Edit(props) {
  // gets the movie id from the URL
  const { id } = useParams();
  // to redirect after saving
  const navigate = useNavigate();

  // state to hold the movie data in the form
  const [movie, setMovie] = useState({
    title: "",
    year: "",
    poster: "",
  });

  const [loading, setLoading] = useState(true);

  // this loads the movie data when the component mounts (axios version)
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/movie/" + id)
      .then((response) => {
        setMovie({
          title: response.data.title,
          year: response.data.year,
          poster: response.data.poster,
        });
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  // handle changes to any input field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // submit the updated movie back to the API (axios version)
  const handleSubmit = (event) => {
    event.preventDefault();

    const newMovie = { id, ...movie };

    axios
      .put("http://localhost:4000/api/movie/" + id, newMovie)
      .then((res) => {
        console.log(res.data);
        // go back to the read/list page
        navigate("/read");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Movie</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Movie Title: </label>
          <input
            type="text"
            name="title"
            className="form-control"
            value={movie.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Release Year: </label>
          <input
            type="text"
            name="year"
            className="form-control"
            value={movie.year}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Poster URL: </label>
          <input
            type="text"
            name="poster"
            className="form-control"
            value={movie.poster}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <input
            type="submit"
            value="Edit Movie"
            className="btn btn-primary"
          />
        </div>
      </form>
    </div>
  );
}
