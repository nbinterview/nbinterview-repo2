import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import router from './models/bookrouter.js';
import 'dotenv/config';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}))

app.use('/', router)

const port = process.env.PORT || 5000;
const url = process.env.MONGODB_URI;

mongoose.connect("mongodb://localhost:27017/books")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err))

app.listen(5000, () => {
    console.log("Server connected... port run on: ", port, url)
})