const mongoose = require("mongoose")

// Favorite movie schema
const favoriteSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    movieId:{
        type:Number,
        required:true
    },

    title:{
        type:String
    },

    poster:{
        type:String
    }

},{timestamps:true})

module.exports = mongoose.model("Favorite", favoriteSchema)