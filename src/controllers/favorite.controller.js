const Favorite = require("../models/favorite.model")

// ADD FAVORITE
exports.addFavorite = async (req,res)=>{

    try{

        const {movieId,title,poster} = req.body

        const favorite = await Favorite.create({
            user:req.userId,
            movieId,
            title,
            poster
        })

        res.status(201).json({
            message:"Movie added to favorites",
            favorite
        })

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}



// GET USER FAVORITES
exports.getFavorites = async (req,res)=>{

    try{

        const favorites = await Favorite.find({
            user:req.userId
        })

        res.json(favorites)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}



// REMOVE FAVORITE
exports.removeFavorite = async (req,res)=>{

    try{

        const movieId = req.params.movieId

        await Favorite.findOneAndDelete({
            user:req.userId,
            movieId
        })

        res.json({
            message:"Favorite removed"
        })

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}