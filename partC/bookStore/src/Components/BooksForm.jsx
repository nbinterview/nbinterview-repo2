import { useState } from "react"
import apiServices from "../apiServices/api"
import { useNavigate } from "react-router-dom"

import TextField from '@mui/material/TextField';
import toast from "react-hot-toast";

const BooksForm = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        title: "",
        author: "",
        price: 0
    })


    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(prev => ({
            ...prev,
            [name]: value

        }));
    }

    const handleBookAdd = async () => {
        try {
            if (form.title  === "") {
                return toast.error("title is required")
            }
            if (form.author==="") {
                return toast.error("author is required")
            }
            if (form.price < 1) {
                return toast.error("Price need to grater ther 0")
            }
            const response = await apiServices.addBooks(form)
          
            if (response.response_code === 200) {
                setForm({
                    title: "",
                    author: "",
                    price: 0
                })
                toast.success(response?.message)
                navigate("/")
            }
        } catch (err) {
            console.log("err", err)
            toast.error(err.message)
        }
    }


    console.log(form)
    return (
        <>
            <div className="flex justify-between items-center w-full border p-3">

                <h1 className="text-bold">Add Books</h1>

            </div>

            < div className=" w-full justify-center items-center p-10">
                <div className="flex flex-col w-80 gap-2 justify-center  ">
                    <TextField

                        placeholder="Title"
                        id="outlined-required"
                        label="Title"
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                    />
                    <TextField
                        placeholder="author"
                        id="outlined-disabled"
                        label="Author"
                        name="author"
                        value={form.author}
                        onChange={handleChange}
                    />
                    <TextField
                        placeholder="price"
                        type="number"
                        id="outlined-disabled"
                        label="Price"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                    />
                    <button className="p-2 cursor-pointer bg-red-300 text-white rounded" onClick={handleBookAdd}>Add Book</button>
                </div>
            </div>

        </>
    )
}

export default BooksForm