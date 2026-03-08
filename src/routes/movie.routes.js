const express = require("express")

const {getTrending,searchMovie,getMovieDetails,getMovieTrailer,getMovieCast} = require("../controllers/movie.controller")

const router = express.Router()

router.get("/trending", getTrending)

router.get("/search", searchMovie)

router.get("/:id", getMovieDetails)

router.get("/:id/trailer", getMovieTrailer)

router.get("/:id/cast", getMovieCast)

module.exports = router