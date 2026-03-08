const express = require("express")

const {addHistory,getHistory,deleteHistory} = require("../controllers/history.controller")

const authMiddleware = require("../middleware/auth.middleware")

const router = express.Router()

router.post("/", authMiddleware, addHistory)

router.get("/", authMiddleware, getHistory)

router.delete("/:movieId", authMiddleware, deleteHistory)

module.exports = router