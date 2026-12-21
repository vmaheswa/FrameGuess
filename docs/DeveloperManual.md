# FrameGuess Development Manual

## 1. About the Application

FrameGuess is an application in which the user guesses movies. It was developed using HTML, CSS, JavaScript, Node.js and Express frameworks. The application retrieves data using TMDB API and stores the players' scores in the Supabase database.

The frontend communicates with the backend using the Fetch API.

## 2. Installation

For the app to run you will need to have installed:

- Node.js v22 or higher
- npm 
- Git 
- Any code editor, like Visual Studio Code

Clone/download the repository with FrameGuess. Open a command-line interface in the root Folder of FrameGuess and execute:

```
npm install
```

It will install all dependencies mentioned in package.json.

## 3. Environment Variables

Create the .env file in the root Folder of the FrameGuess. Add following environment variables using your credentials:

```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
TMDB_API_KEY=your_tmdb_api_key
```

Do not push the .env file to GitHub because it has the application credentials.

## 4. Database Setup

Using Supabase, create a table `scores` that has following columns:

| Column     | Data type   |
| ---------- | ----------- |
| id         | int8        |
| created_at | timestamptz |
| username   | text        |
| score      | int4        |

Auto-generate the value of `id`. Set the default value of `created_at` equal to now.

Make sure the application can read from and write in the table.

## 5. Running the Application

From the root FrameGuess folder, execute the following command:

```
node index.js
```

Afterward, open the following URL in the browser:

http://localhost:3000

Stop the application in the terminal using `Control`+`C`.

## 6. Project Structure

| File | Purpose |
| --- | --- |
| index.js | Express server and API endpoints |
| Home.html | Main movie guessing game |
| About.html | Application information and movie carousel |
| Help.html | Game instructions and scoring information |
| Leaderboard.html | Player rankings and score visualization |
| game.js | Game logic, hints, scoring, and score submitting |
| about.js | Dynamic movie carousel |
| leaderboard.js | Player rankings, statistics, and Chart.js |
| style.css | Application styles |
| package.json | Dependencies for the project |
| vercel.json | Deploying configuration |
| .gitignore | Keeps unneeded and personal files out of version control |

Frontend HTML, CSS and JS files reside in the `public` directory.

## 7. API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/leaderboard | Returns the score data from the Supabase database |
| POST | /api/score | Saves the username and score in the Supabase database |
| GET | /api/movie | Retrieves popular movies from the TMDB API |
| GET | /api/movie/:id | Retrieves a movie with cast from the TMDB API |

### POST /api/score

Request body example:

```json
{
    "username": "ExamplePlayer",
    "score": 250
}
```

After the server receives the client's request it parses the username and score and saves them in the scores table.

## 8. Testing

The application was tested manually while developing it. It has no automated tests.

For testing purposes:
1. Start the Express server
2. Open the homepage
3. Correctly and incorrectly guess the movies
4. Finish all 5 guessing rounds
5. Provide your username and score at the end of the game
6. Make sure that the score is shown in the leaderboard
7. Render the movie carousel and score graph 
8. Access all pages

## 9. Deployment

The application is ready to be deployed to Vercel. Import its GitHub repository to Vercel, provide 3 environment variables in the Settings section of your project and deploy the application. Afterward, test all pages and API endpoints using the provided by Vercel domain.

## 10. Known limitations

- Movies are retrieved using the TMDB API
- There might be some movies that do not have poster image and other features
- Internet connection is required for the movie retrieval
- The application was not fully tested on the mobile device
- Users can attempt guessing any movie unlimited number of times
- Scores are not validated in the backend 
- API endpoints don't validate their input nor handle possible errors

## 11. Future development

Among improvements to the application are:
- User authentication 
- Challenges and daily movies
- Difficulty levels
- Timed rounds
- Movies filter by genre
- Mobile responsiveness 
- Score validation in the server 
- Tests