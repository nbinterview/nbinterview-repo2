const express = require("express")
require("dotenv").config()
const mongoose = require("mongoose")
const cors = require("cors")
const booksRouter = require("./router/booksRouter")

const app = express()
app.use(express.json())
app.use(cors())

const PORT = process.env.PORT || 4000

const connectionString = process.env.MONGODB_URL || "mongodb://localhost:27017/books"

const dbRun = async()=>{
    try{
   await mongoose.connect(connectionString)
   console.log("mongoDb Conneted")
    }catch(err){
        console.log(err)
    }
}

dbRun()

app.use("/api",booksRouter)
app.listen(PORT , (err)=>{
    if(err){
        console.log(err)
    }
})


