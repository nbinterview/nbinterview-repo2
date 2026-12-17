const express = require("express")
const booksController = require("../controller/booksController")

const booksRouter = express.Router()

booksRouter.get("/books",booksController.getBooks)
booksRouter.post("/books",booksController.addBooks)
booksRouter.delete("/books/:id",booksController.deleteBook)
module.exports = booksRouter