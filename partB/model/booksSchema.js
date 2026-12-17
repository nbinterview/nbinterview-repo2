const mongoose = require("mongoose")


const Schema = new mongoose.Schema


const bookShema = Schema({
    title :{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    price:{
        type : Number,
        required:true,
        min: [1, 'Must be at least 1, got {VALUE}'], 
    },
    inStock : {
        type: Boolean,
        default : true
    }
})

const booksModel = mongoose.model("Books" , bookShema)
module.exports = booksModel