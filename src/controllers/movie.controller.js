const tmdbService = require("../services/tmdb.service")


// TRENDING MOVIES
exports.getTrending = async (req,res)=>{

    const movies = await tmdbService.getTrendingMovies()

    res.json(movies)
}


// SEARCH MOVIES
exports.searchMovie = async (req,res)=>{

    const query = req.query.q

    const movies = await tmdbService.searchMovies(query)

    res.json(movies)
}


// MOVIE DETAILS
exports.getMovieDetails = async (req,res)=>{

    const movieId = req.params.id

    const movie = await tmdbService.getMovieDetails(movieId)

    res.json(movie)
}

exports.getMovieTrailer = async (req,res)=>{

    const movieId = req.params.id

    const data = await tmdbService.getMovieTrailer(movieId)

    const trailer = data.results.find(
        video => video.type === "Trailer" && video.site === "YouTube"
    )

    res.json(trailer)

}

exports.getMovieCast = async (req,res)=>{

    try{

        const movieId = req.params.id

        const data = await tmdbService.getMovieCast(movieId)

        res.json(data.cast)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}