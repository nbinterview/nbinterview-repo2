import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import expenseRoutes from './routes/expenseRoutes.js';
import bookrouter from './models/bookrouter.js';
import { errorHandler, AppError } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/', bookrouter)
app.use('/api/expenses', expenseRoutes);



// Catch-all for unknown routes
app.use((req, res, next) => {
    next(new AppError(`Route ${req.originalUrl} not found`, 404));
});


// Central Error-Handling Middleware
app.use(errorHandler);


const port = process.env.PORT || 5000;
const url = process.env.MONGODB_URI;


// Database Connection & Server Start
mongoose
    .connect(url)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => console.log(`Backend running on http://localhost:${port}`));
    })
    .catch((err) => console.error('MongoDB connection error:', err));

