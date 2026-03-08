const User = require("../models/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")


// USER REGISTER CONTROLLER
exports.register = async (req,res) => {

    try {

        const {username,email,password} = req.body

        // password ko secure banane ke liye hash karte hain
        const hashedPassword = await bcrypt.hash(password,10)

        // new user create
        const user = await User.create({
            username,
            email,
            password:hashedPassword
        })

        res.status(201).json({
            message:"User registered successfully",
            user
        })

    } catch (error) {

        res.status(500).json({
            message:error.message
        })

    }

}



// USER LOGIN CONTROLLER
exports.login = async (req,res) => {

    try {

        const {email,password} = req.body

        // database me user search
        const user = await User.findOne({email})

        if(!user){
            return res.status(404).json({
                message:"User not found"
            })
        }

        // password check
        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.status(400).json({
                message:"Invalid password"
            })
        }

        // JWT token generate
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )

        res.json({
            message:"Login successful",
            token,
            user
        })

    } catch (error) {

        res.status(500).json({
            message:error.message
        })

    }

}

exports.getMe = async (req,res)=>{

    try{

        const user = await User.findById(req.userId).select("-password")

        res.json(user)

    }catch(error){

        res.status(500).json({
            message:error.message
        })

    }

}