import { useState } from "react"
import apiServices from "../apiServices/api"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import toast from "react-hot-toast";


const BooksTable = () => {
    const navigate = useNavigate()

    const [books, setBooks] = useState([])

    const [loader, setLoader] = useState(false)

    const getBooks = async () => {
        try {
            setLoader(true)
            const booksData = await apiServices.getAllBooks()
            console.log("booksData", booksData)
            if (booksData.response_code === 200) {
                setLoader(false)
                setBooks(booksData.books)
            }
        } catch (err) {
            console.log(err)
            setLoader(false)
            toast.error(err.message)
        } finally {
            setLoader(false)
        }
    }

    const handleDelete = async (id) => {
        console.log("hii")
        try {
            const deleteBook = await apiServices.deleteBookApi(id)
            if (deleteBook.response_code === 200) {
                toast.success(deleteBook?.message)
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
            <div className="flex justify-between items-center w-full border shadow-xl p-3">

                <h1 className="text-bold">Books List</h1>
                <button onClick={() => navigate('/addbook')} className="p-2 bg-blue-300 text-white rounded cursor-pointer">Add Book</button>
            </div>



            {!loader ? (<TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Book Title</TableCell>
                            <TableCell align="right">Author</TableCell>
                            <TableCell align="right">Price</TableCell>
                            <TableCell align="right">Action</TableCell>

                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {books.map((row) => (
                            <TableRow
                                key={row._id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {row.title}
                                </TableCell>
                                <TableCell align="right">{row.author}</TableCell>
                                <TableCell align="right">{row.price}</TableCell>
                                <TableCell align="right"><button className="p-2 cursor-pointer bg-red-300 text-white rounded" onClick={() => handleDelete(row?._id)}>Delete</button></TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>) : (<>Loading...</>)}

        </>
    )
}
export default BooksTable