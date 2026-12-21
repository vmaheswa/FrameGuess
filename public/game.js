let movies = [];
let currentMovie;
let movieDetails;
let movieCredits;

let hintsLeft = 3;
let score = 0;
let roundComplete = false;
let round = 1;

async function loadUpSite() {

    const movieData = await fetch('/api/movie')
        .then((result) => result.json());

    movies = movieData.results;


    const randomIndex = Math.floor(Math.random() * movies.length);

    currentMovie = movies[randomIndex];

    movies.splice(randomIndex, 1);

    const movieInfo = await fetch('/api/movie/' + currentMovie.id)
        .then((result) => result.json());


    movieDetails = movieInfo.details;
    movieCredits = movieInfo.credits;


    document.getElementById('yearClue').innerHTML =
        movieDetails.release_date.slice(0, 4);


    document.getElementById('nextHint').onclick = revealHint;
    document.getElementById('guess-form').onsubmit = checkGuess;
    document.getElementById('nextRound').onclick = nextRound;
    document.getElementById('score-form').onsubmit = saveScore;

}



function revealHint() {

    if (roundComplete == true) {
    return;
    }
    if (hintsLeft == 3) {

        document.getElementById('genreClue').innerHTML =
            movieDetails.genres[0].name;

        hintsLeft = hintsLeft - 1;

    }


    else if (hintsLeft == 2) {

        document.getElementById('castClue').innerHTML =
            movieCredits.cast[0].name;

        hintsLeft = hintsLeft - 1;

    }


    else if (hintsLeft == 1) {

        document.getElementById('plotClue').innerHTML =
            movieDetails.overview;

        hintsLeft = hintsLeft - 1;

    }


    else {

        document.getElementById('feedback').innerHTML =
            'No more hints available!';

    }


    document.getElementById('hintsLeft').innerHTML = hintsLeft;

}

function checkGuess(event) {

    event.preventDefault();

    if (roundComplete == true) {
        return;
    }


    const guess = document.getElementById('movieGuess').value.trim();

    const answer = movieDetails.title;


    if (guess.toLowerCase() == answer.toLowerCase()) {

        const points = 25 + (hintsLeft * 25);

        score = score + points;

        document.getElementById('score').innerHTML = score;

        document.getElementById('feedback').innerHTML =
            'Correct! You earned ' + points + ' points!';

        roundComplete = true;

        document.getElementById('moviePoster').innerHTML =
            '<img src="https://image.tmdb.org/t/p/w500' +
            movieDetails.poster_path + '" alt="Movie Poster">';

    }


    else {

        document.getElementById('feedback').innerHTML =
            'Incorrect! Try again or reveal another clue.';

    }

}

async function nextRound() {

    if (roundComplete == false) {

        document.getElementById('feedback').innerHTML =
            'Guess the movie correctly before continuing!';

        return;
    }


    if (round == 5) {

    document.getElementById('feedback').innerHTML =
        'Game Complete! Final Score: ' + score;

    document.getElementById('save-score').style.display = 'block';

    document.getElementById('nextRound').style.display = 'none';

    return;

}


    round = round + 1;

    hintsLeft = 3;

    roundComplete = false;


    const randomIndex = Math.floor(Math.random() * movies.length);

    currentMovie = movies[randomIndex];

    movies.splice(randomIndex, 1);

    const movieInfo = await fetch('/api/movie/' + currentMovie.id)
        .then((result) => result.json());


    movieDetails = movieInfo.details;
    movieCredits = movieInfo.credits;


    document.getElementById('round').innerHTML = round + ' / 5';

    document.getElementById('hintsLeft').innerHTML = hintsLeft;


    document.getElementById('yearClue').innerHTML =
        movieDetails.release_date.slice(0, 4);


    document.getElementById('genreClue').innerHTML = 'Locked';

    document.getElementById('castClue').innerHTML = 'Locked';

    document.getElementById('plotClue').innerHTML = 'Locked';


    document.getElementById('movieGuess').value = '';
    document.getElementById('moviePoster').innerHTML = '?';

    document.getElementById('feedback').innerHTML = '';

}

async function saveScore(event) {

    event.preventDefault();


    const username = document.getElementById('username').value.trim();

    if (username == '') {

        document.getElementById('saveFeedback').innerHTML =
            'Please enter a username.';

        return;
    }


    const response = await fetch('/api/score', {

        method: 'POST',

        headers: {
            'Content-type': 'application/json'
        },

        body: JSON.stringify({
            username: username,
            score: score
        })

    });


    if (response.ok) {

        document.getElementById('saveFeedback').innerHTML =
            'Score successfully saved!';

        document.getElementById('score-form').style.display = 'none';

    }

    else {

        document.getElementById('saveFeedback').innerHTML =
            'Unable to save score. Try again.';

    }

}
window.onload = loadUpSite;