import express from 'express';
const app = express();
const port = 3000;

import cors from 'cors';
app.use(cors());

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

import bodyParser from 'body-parser';
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


import mongoose from 'mongoose';
mongoose.connect('mongodb+srv://admin:admin@cluster0.2gc0uml.mongodb.net/?appName=Cluster0');

const movieSchema = new mongoose.Schema({
  title: String,
  year: String,
  poster: String
});

const movieModel = mongoose.model('Movie', movieSchema);

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.get('/api/movies', async (req, res) => {
  // const myMovies = [
  //   {
  //     "Title": "Avengers: Infinity War (server)",
  //     "Year": "2018",
  //     "imdbID": "tt4154756",
  //     "Type": "movie",
  //     "Poster": "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"
  //   },
  //   {
  //     "Title": "Captain America: Civil War (server)",
  //     "Year": "2016",
  //     "imdbID": "tt3498820",
  //     "Type": "movie",
  //     "Poster": "https://m.media-amazon.com/images/M/MV5BMjQ0MTgyNjAxMV5BMl5BanBnXkFtZTgwNjUzMDkyODE@._V1_SX300.jpg"
  //   },
  //   {
  //     "Title": "World War Z (server)",
  //     "Year": "2013",
  //     "imdbID": "tt0816711",
  //     "Type": "movie",
  //     "Poster": "https://m.media-amazon.com/images/M/MV5BNDQ4YzFmNzktMmM5ZC00MDZjLTk1OTktNDE2ODE4YjM2MjJjXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg"
  //   }
  // ]
 const movies = await movieModel.find({});
  res.json({myArray:movies});

  
})


app.post('/api/movies', async (req, res) => {

  const { title, year, poster } = req.body;

  const newMovie = new movieModel({ title, year, poster });
  await newMovie.save();
  console.log('Movie saved:', newMovie);  
  res.status(201).json({ message: 'Movie created successfully', movie: newMovie });
})


app.get('/api/movie/:id', async (req, res) => {
  const movie = await movieModel.findById(req.params.id);
  res.send(movie);
});

app.put('/api/movie/:id', async (req, res) => {
    let movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.send(movie);
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

//route to delete a specific movie by ID
app.delete('/api/movie/:id', async (req, res) => {
    try {
        console.log('Deleting movie with ID:', req.params.id);
      //finds movie by id and deletes it from mongo db
        const movie = await Movie.findByIdAndDelete(req.params.id);
      //sends confirmation response to frontend
        res.status(200).send({
            message: "Movie deleted successfully",
            movie: movie
        });
    } catch (error) {
        console.error("Error deleting movie:", error);
        //error if something goes wrong
        res.status(500).send({ message: "Error deleting movie" });
    }
});
