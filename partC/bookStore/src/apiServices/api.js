import axios from "axios"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api"
const getAllBooks = async()=>{
    try{
        const response = await axios.get(`${API_URL}/books`)
        return response.data
    }catch(err){
        console.log(err)
        throw err
    }
}

const addBooks = async(payload)=>{
    try{
        const response = await axios.post(`${API_URL}/books`,payload)
        return response.data
    }catch(err){
        console.log(err)
        throw err
    }
}
const deleteBookApi = async(id)=>{
    try{
        const response = await axios.delete(`${API_URL}/books/${id}`)
        return response.data
    }catch(err){
        console.log(err)
        throw err
    }
}

const apiServices = {getAllBooks,addBooks,deleteBookApi}

export default apiServices