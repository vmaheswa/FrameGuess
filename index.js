const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);
const tmdbKey = process.env.TMDB_API_KEY;

app.get('/', (req, res) => {
  res.sendFile('public/Home.html', { root: __dirname });
});

app.get('/api/leaderboard', async (req, res) => {
  console.log('Attempting to get all Scores');

  const { data, error } = await supabase.from('scores').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
 
 
 
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Received Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.post('/api/score', async (req, res) => {
  console.log('Attempting to add Score');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const username = req.body.username;
  const score = req.body.score;

  if (!username || score < 0 || score > 500 || score == null) {

    res.statusCode = 400;

    res.json({
        message: 'Invalid username or score',
    });

    return;

  }
  const { data, error } = await supabase
    .from('scores')
    .insert([
      {
        username: username,
        score: score,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.get('/api/movie', async (req, res) => {
  const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${tmdbKey}`);
  const data = await response.json();
  res.json(data);
});

app.get('/api/movie/:id', async (req, res) => {

    const movieId = req.params.id;


    const detailsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${tmdbKey}`);

    const details = await detailsResponse.json();


    const creditsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${tmdbKey}`);

    const credits = await creditsResponse.json();


    res.json({
        details: details,
        credits: credits
    });

});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});
