import express from 'express';
import { bookPost, deleteBook, getBooks } from './bookcontroller.js';

const router = express.Router();

router.post('/api/books', bookPost);
router.get('/api/books', getBooks);
router.delete('/api/books', deleteBook);
router.get('/', (req, res) => {
    res.status(200).json({status: true, message: "Request hitted"})
})

export default router