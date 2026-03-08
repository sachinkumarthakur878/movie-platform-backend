const axios = require("axios")

const BASE_URL = "https://api.themoviedb.org/3"


// TRENDING MOVIES
exports.getTrendingMovies = async () => {

    const res = await axios.get(
        `${BASE_URL}/trending/movie/week?api_key=${process.env.TMDB_API}`
    )

    return res.data
}


// SEARCH MOVIES
exports.searchMovies = async (query) => {

    const res = await axios.get(
        `${BASE_URL}/search/movie?api_key=${process.env.TMDB_API}&query=${query}`
    )

    return res.data
}


// MOVIE DETAILS
exports.getMovieDetails = async (movieId) => {

    const res = await axios.get(
        `${BASE_URL}/movie/${movieId}?api_key=${process.env.TMDB_API}`
    )

    return res.data
}

exports.getMovieTrailer = async (movieId) => {

    const res = await axios.get(
        `${BASE_URL}/movie/${movieId}/videos?api_key=${process.env.TMDB_API}`
    )

    return res.data
}

exports.getMovieCast = async (movieId) => {

    const res = await axios.get(
        `${BASE_URL}/movie/${movieId}/credits?api_key=${process.env.TMDB_API}`
    )

    return res.data
}

