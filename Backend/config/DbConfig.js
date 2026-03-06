import mongoose from "mongoose";
import "dotenv/config"


let MONGOOSE_URL = process.env.MONGOOSE_URL

async function connectDb() {
    try {
        await mongoose.connect(MONGOOSE_URL)
        console.log("DataBase Connected....")
    } catch (error) {
        console.log(error)
    }
}

export default connectDb;