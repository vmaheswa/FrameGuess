async function loadMovies() {

    const movieData = await fetch('/api/movie')
        .then((result) => result.json());


    const movies = movieData.results.slice(0, 10);

    const movieSlides = document.getElementById('movieSlides');


    movies.forEach((movie) => {

        const slide = document.createElement('div');

        slide.setAttribute('class', 'swiper-slide');


        slide.innerHTML =
            '<img src="https://image.tmdb.org/t/p/w500' +
            movie.poster_path + '" alt="Movie Poster">' +
            '<h3>' + movie.title + '</h3>';


        movieSlides.appendChild(slide);

    });



    new Swiper('.swiper', {

        direction: 'horizontal',

        loop: true,

        pagination: {
            el: '.swiper-pagination'
        },

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
        }

    });

}


window.onload = loadMovies;