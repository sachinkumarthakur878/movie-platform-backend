const express = require("express")

const {addReview,getReviews,deleteReview} = require("../controllers/review.controller")

const authMiddleware = require("../middleware/auth.middleware")

const router = express.Router()

router.post("/", authMiddleware, addReview)

router.get("/:movieId", getReviews)

router.delete("/:id", authMiddleware, deleteReview)

module.exports = router