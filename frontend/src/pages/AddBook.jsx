import { useState } from 'react';
import styles from '../../src/styles/books.module.css';

const AddBook = () => {
    const [bookData, setBookData] = useState({title: "", author: "", price: 0});

    // const onChangeData = (e) => {
    //     setBookData(() => ...[e.target.name] = e.target.value);
    // }

    console.log(bookData)

    return (
        <>
            <div className={styles.addBookContainer}>
                <div className={styles.bookBtn}>
                    <button>View Book Lists</button>
                </div>
                <div className={styles.pageHeading}>
                    <h1>Add Book</h1>
                </div>
                <div className={styles.formContainer}>
                    <div>
                        <p>Title: </p>
                        <input type="text" name='title' value={bookData.title} placeholder='Enter a Title'   />
                        <br /><br />
                        <p>Author: </p>
                        <input type="text" name='author' value={bookData.author} placeholder='Enter Author name' />
                        <br /><br />
                        <p>Price: </p>
                        <input type="number" name='price' value={bookData.price} placeholder='Enter the price amount' />
                        <br /><br />
                        <div className={styles.submitBtn}>
                            <button>Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddBook