const Review = require("../models/review.model")

// add review
exports.addReview = async (req,res)=>{

    try{

        const {movieId,review,rating} = req.body

        const newReview = await Review.create({
            user:req.userId,
            movieId,
            review,
            rating
        })

        res.status(201).json(newReview)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}



// get reviews
exports.getReviews = async (req,res)=>{

    try{

        const movieId = req.params.movieId

        const reviews = await Review.find({movieId})
            .populate("user","username")

        res.json(reviews)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}

// delete review
exports.deleteReview = async (req,res)=>{

    try{

        const reviewId = req.params.id

        const review = await Review.findById(reviewId)

        if(!review){
            return res.status(404).json({
                message:"Review not found"
            })
        }

        // check review owner
        if(review.user.toString() !== req.userId){
            return res.status(403).json({
                message:"You can delete only your review"
            })
        }

        await Review.findByIdAndDelete(reviewId)

        res.json({
            message:"Review deleted successfully"
        })

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}