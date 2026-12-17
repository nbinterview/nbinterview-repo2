import { useState } from "react"
import apiServices from "../apiServices/api"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"


const BooksTable = () => {
    const navigate = useNavigate()

    const [books, setBooks] = useState([])

    const getBooks = async () => {
        try {
            const booksData = await apiServices.getAllBooks()
            console.log("booksData", booksData)
            if (booksData.response_code === 200) {
                setBooks(booksData.books)
            }
        } catch (err) {
            console.log(err)
        }
    }

    const handleDelete = async (id) => {
        console.log("hii")
        try {
            const deleteBook = await apiServices.deleteBookApi(id)
            if(deleteBook.response_code ===200) {
                alert("book Deleted")
                getBooks()
            }
        } catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        getBooks()
    }, [])
    return (
        <>
            <div className="flex justify-between w-80 border p-10">

                <h1 className="">Books</h1>
                <button onClick={() => navigate('/addbook')} className="p-2 bg-blue-300 text-white rounded">Add Book</button>
            </div>

            {books?.map((data) => (
                <li>{data.title} <button className="cursor-pointer" onClick={()=>handleDelete(data?._id)}>Delete</button></li>
            ))}
        </>
    )
}
export default BooksTable