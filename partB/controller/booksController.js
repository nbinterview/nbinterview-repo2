const { default: mongoose } = require("mongoose")
const booksModel = require("../model/booksSchema")

const getBooks = async (req, res) => {
    try {

        const dbBooksData = await booksModel.find()
        res.status(200).json({ response_code: 200, message: "Books Fetched SuccessFully", books: dbBooksData })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal Server Error", error: err })
    }
}
const addBooks = async (req, res) => {
    try {
        const { title, author, price } = req.body

        if (!title || !author) {
            return res.status(400).json({ response_code: 400, message: "Required Fields are Missing" })
        }

        const newBook = new booksModel({
            title,
            author,
            price,
            createdAt : new Date()
        })

        await newBook.save()
        res.status(200).json({ response_code: 200, message: "Book add SuccessFully" })
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal Server Error", error: err })
    }
}

const deleteBook = async(req,res)=>{
    try{
        const {id} = req.params

        if(!id){
            return res.status(400).json({ response_code: 400, message: "Required Fields are Missing" })
        }

        await booksModel.deleteOne({_id:id})
        res.status(200).json({ response_code: 200, message: "Book deleted SuccessFully" })
    }catch(err){
        console.log(err)
        res.status(500).json({ message: "Internal Server Error", error: err })
    }
}


const booksController = { getBooks,addBooks,deleteBook }


module.exports = booksController