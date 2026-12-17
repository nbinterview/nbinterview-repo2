import { useState } from "react"
import apiServices from "../apiServices/api"
import { useNavigate } from "react-router-dom"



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
            const response = await apiServices.addBooks(form)
            console.log("response", response)
            if (response.response_code === 200) {
                setForm({
                    title: "",
                    author: "",
                    price: 0
                })
                navigate("/")

            }
        } catch (err) {
            console.log(err)
        }
    }


    console.log(form)
    return (
        <>
            <h1>Add Books</h1>
            <input
                placeholder="title"
                name="title"
                value={form.title}
                onChange={handleChange} />
            <input
                placeholder="author"
                name="author"
                value={form.author}
                onChange={handleChange} />
            <input
                placeholder="price"
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange} />


            <button onClick={handleBookAdd}>Add Book</button>
        </>
    )
}

export default BooksForm