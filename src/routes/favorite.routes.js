const express = require("express")

const {addFavorite,getFavorites,removeFavorite} = require("../controllers/favorite.controller")

const authMiddleware = require("../middleware/auth.middleware")

const router = express.Router()

// add favorite
router.post("/", authMiddleware, addFavorite)

// get favorites
router.get("/", authMiddleware, getFavorites)

// remove favorite
router.delete("/:movieId", authMiddleware, removeFavorite)

module.exports = router