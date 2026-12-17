
import { Route, Routes } from 'react-router-dom'
import './App.css'
import BooksTable from './Components/BooksTable'
import BooksForm from './Components/BooksForm'
import  { Toaster } from 'react-hot-toast';
function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<BooksTable />} />
        <Route path='/addbook' element={<BooksForm />} />
      </Routes>
      <Toaster/>
    </>
  )
}

export default App
