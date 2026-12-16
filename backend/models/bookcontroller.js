import bookModel from "./bookmodel.js";

export const bookPost = async(req, res) => {
    try {
        console.log("Success")
        const {title, author, price, inStock} = req?.body;

        if(!title || !author || !price || !inStock) {
            return res.status(400).json({status: false, message: "Fill the empty fields"});
        } 

        const saveBook = new bookModel({
            title: title,
            author: author,
            price: price,
            inStock: inStock,
        })

        await saveBook.save();

        return res.status(201).json({status: true, message: "Book Created Successfully"});
    } catch(err) {
        console.log(err);
        return res.status(404). json({status: false, message: "Something went wrong"})
    }
}

export const getBooks = async(req, res) => {
    try {
        const data = await bookModel.find();
        return res.status(200).json({status: true, message: "Retrive data successfully", data: data})
    } catch(err) {
        console.log(err);
        return res.status(404).json({status: false, message: "something went wrong"})
    }
}

export const deleteBook = async(req, res) => {
    try {
        const title = req?.body.title;

        await bookModel.findOneAndDelete({title: title});

        return res.status(200).json({status: true, message: "book Deleted successfully"});
    } catch(err) {
        console.log(err);
        return res.status(404).json({status: false, message: "Someting went wrong"});
    }
}