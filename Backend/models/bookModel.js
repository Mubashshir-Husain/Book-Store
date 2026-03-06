import mongoose from "mongoose";

let bookSchema = new mongoose.Schema({
        poster:String,
        title:String,
        price:Number
})

let bookModel = mongoose.model("book", bookSchema)

export default bookModel;