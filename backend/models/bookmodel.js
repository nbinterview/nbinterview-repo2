import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        required: true,
        type: String,
    },
    author: {
        required: true,
        type: String,
    },
    price: {
        requied: true,
        type: Number
    },
    inStock: {
        type: Boolean,
        default: true
    }
})

const bookModel = new mongoose.model("book", bookSchema);

export default bookModel;