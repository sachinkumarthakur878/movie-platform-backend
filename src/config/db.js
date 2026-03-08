const mongoose = require("mongoose")

// ye function MongoDB database se connection banata hai
const connectDB = async () => {

    try {

        // mongoose connect karega database se
        await mongoose.connect(process.env.MONGO_URI)

        console.log("MongoDB Connected")

    } catch (error) {

        console.log(error)

        // agar error aaye to server band ho jayega
        process.exit(1)

    }

}

module.exports = connectDB