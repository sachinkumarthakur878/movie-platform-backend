const History = require("../models/history.model")

// add history
exports.addHistory = async (req,res)=>{

    try{

        const {movieId,title,poster} = req.body

        const history = await History.create({
            user:req.userId,
            movieId,
            title,
            poster
        })

        res.status(201).json(history)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}



// get history
exports.getHistory = async (req,res)=>{

    try{

        const history = await History.find({
            user:req.userId
        })

        res.json(history)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}



// delete history
exports.deleteHistory = async (req,res)=>{

    try{

        const movieId = req.params.movieId

        await History.findOneAndDelete({
            user:req.userId,
            movieId
        })

        res.json({
            message:"History removed"
        })

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}