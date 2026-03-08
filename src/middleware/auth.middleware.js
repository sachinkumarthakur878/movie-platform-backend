const jwt = require("jsonwebtoken")

// middleware jo token verify karega
const authMiddleware = (req,res,next)=>{

    try{

        // header se token lena
        const authHeader = req.headers.authorization

        if(!authHeader){
            return res.status(401).json({
                message:"Token required"
            })
        }

        // Bearer TOKEN
        const token = authHeader.split(" ")[1]

        // token verify
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        // user id request me store
        req.userId = decoded.id

        next()

    }catch(error){

        return res.status(401).json({
            message:"Invalid Token"
        })

    }

}

module.exports = authMiddleware