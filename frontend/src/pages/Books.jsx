import { useEffect } from 'react';
import styles from '../../src/styles/books.module.css';
import axios from 'axios'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Books = () => {

    const navigate = useNavigate();
    const [list, setList] = useState([]);

    useEffect(() => {
        axios('http://localhost:5000/api/books')
            .then((res) => { setList(res.data.data); console.log(res.data) })
            .catch((err) => console.log(err));
    }, [])

    return (
        <>
            <div className={styles.pageHeading}>
                <h1>books Listing</h1>
            </div>

            <div className={styles.bookBtn}>
                <button onClick={() => navigate('/addbook')}>
                    Add Book
                </button>
            </div>
            <div className={styles.listGrid}>
                {list.map((val, index) => (
                    <div key={index} className={styles.listContainer}>
                        <div >
                            <h2>Book Title: {val.title}</h2>
                            <h3>Author: {val.author}</h3>
                            <p>Price: {val.price}</p>
                            {/* <p>in stock</p> */}
                        </div>
                    </div>
                ))}
            </div>

        </>
    )
}

export default Books;