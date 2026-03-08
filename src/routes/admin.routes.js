const express = require("express")

const {getUsers,deleteUser} = require("../controllers/admin.controller")

const authMiddleware = require("../middleware/auth.middleware")
const adminMiddleware = require("../middleware/admin.middleware")

const router = express.Router()

router.get("/users", authMiddleware, adminMiddleware, getUsers)

router.delete("/user/:id", authMiddleware, adminMiddleware, deleteUser)

module.exports = router