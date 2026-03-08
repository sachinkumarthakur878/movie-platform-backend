const User = require("../models/user.model")

// get all users
exports.getUsers = async (req,res)=>{

    const users = await User.find()

    res.json(users)

}

// delete user
exports.deleteUser = async (req,res)=>{

    const userId = req.params.id

    await User.findByIdAndDelete(userId)

    res.json({
        message:"User deleted"
    })

}