import { Suspense } from 'react'
import './App.css'
import AddBook from './pages/AddBook'
import Books from './pages/Books'
import {BrowserRouter, Routes, Route} from "react-router-dom"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Books />} />
          <Route path='/addbook' element={<AddBook />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
