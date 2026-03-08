const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")

const authRoutes = require("./routes/auth.routes")
const movieRoutes = require("./routes/movie.routes")
const favoriteRoutes = require("./routes/favorite.routes")
const reviewRoutes = require("./routes/review.routes")
const historyRoutes = require("./routes/history.routes")
const adminRoutes = require("./routes/admin.routes")


const app = express()

// database connect
connectDB()

// middleware
app.use(cors())
app.use(express.json())   // BODY PARSER FIRST

// routes
app.use("/api/auth", authRoutes)
app.use("/api/movies", movieRoutes)
app.use("/api/favorites", favoriteRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/history", historyRoutes)
app.use("/api/admin", adminRoutes)

module.exports = app