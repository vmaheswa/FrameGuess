async function loadLeaderboard() {

    const players = await fetch('/api/leaderboard')
        .then((result) => result.json());


    players.sort((a, b) => b.score - a.score);


    const leaderboardBody = document.getElementById('leaderboardBody');

    const usernames = [];
    const scores = [];

    let totalScore = 0;
    let rank = 1;



    players.forEach((player) => {

        const row = document.createElement('tr');

        const rankCell = document.createElement('td');
        const nameCell = document.createElement('td');
        const scoreCell = document.createElement('td');


        rankCell.innerHTML = rank;
        nameCell.textContent = player.username;
        scoreCell.innerHTML = player.score;


        row.appendChild(rankCell);
        row.appendChild(nameCell);
        row.appendChild(scoreCell);

        leaderboardBody.appendChild(row);


        usernames.push(player.username);
        scores.push(player.score);

        totalScore = totalScore + player.score;

        rank = rank + 1;

    });



    document.getElementById('totalPlayers').innerHTML = players.length;


    if (players.length > 0) {

        document.getElementById('highestScore').innerHTML =
            players[0].score;

        document.getElementById('averageScore').innerHTML =
            Math.round(totalScore / players.length);

    }



    const ctx = document.getElementById('scoreChart');


    new Chart(ctx, {

        type: 'bar',

        data: {

            labels: usernames,

            datasets: [{

                label: 'Player Scores',

                data: scores,

                backgroundColor: '#e9bd63',

                borderColor: '#e9bd63',

                borderWidth: 1

            }]

        },


        options: {

            plugins: {

                legend: {
                    labels: {
                        color: 'white'
                    }
                }

            },


            scales: {

                x: {

                    ticks: {
                        color: 'white'
                    },

                    grid: {
                        color: '#34384a'
                    }

                },


                y: {

                    beginAtZero: true,

                    ticks: {
                        color: 'white'
                    },

                    grid: {
                        color: '#34384a'
                    }

                }

            }

        }

    });

}


window.onload = loadLeaderboard;