const express = require("express")
const booksController = require("../controller/booksController")

const booksRouter = express.Router()

booksRouter.get("/getBooks",booksController.getBooks)
booksRouter.post("/getBooks",booksController.addBooks)
module.exports = booksRouter