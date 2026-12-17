const express = require("express")
require("dotenv").config()
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()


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
app.listen(PORT , (err)=>{
    if(err){
        console.log(err)
    }
})


