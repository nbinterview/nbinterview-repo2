const booksModel = require("../model/booksSchema")

const getBooks = async(req,res)=>{
    try{

     const dbBooksData = await booksModel.find()
     res.status(200).json({response_code:200,message:"Books Fetched SuccessFully" , books:dbBooksData})
    }catch(err){
        console.log(err)
        res.status(500).json({message:"Internal Server Error",error:err })
    }
}
const addBooks = async(req,res)=>{
    try{
      const {title , author , price} = req.body

      if(!title || !author) { 
        return res.status(400).json({response_code:400,message:"Required Fields are Missing"})
      }
     const dbBooksData = await booksModel.find()
     res.status(200).json({response_code:200,message:"Books Fetched SuccessFully" , books:dbBooksData})
    }catch(err){
        console.log(err)
        res.status(500).json({message:"Internal Server Error",error:err })
    }
}



const booksController = {getBooks}


module.exports = booksController