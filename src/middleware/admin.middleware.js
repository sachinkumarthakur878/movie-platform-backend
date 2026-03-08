const User = require("../models/user.model")

const adminMiddleware = async (req,res,next)=>{

    const user = await User.findById(req.userId)

    if(user.role !== "admin"){
        return res.status(403).json({
            message:"Admin access required"
        })
    }

    next()
}

module.exports = adminMiddleware