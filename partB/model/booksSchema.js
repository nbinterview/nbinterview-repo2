const mongoose = require("mongoose")


const Schema = mongoose.Schema


const bookShema = new Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: [1, 'Must be at least 1, got {VALUE}'],
    },
    inStock: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,

    }


})

const booksModel = mongoose.model("Books", bookShema)
module.exports = booksModel