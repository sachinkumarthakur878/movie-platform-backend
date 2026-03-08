const mongoose = require("mongoose")

const historySchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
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

module.exports = mongoose.model("History",historySchema)