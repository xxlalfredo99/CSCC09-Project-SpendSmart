import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import styles from '../styles/myBooksPage.module.css';

const MyBooksPage = () => {
  const [books, setBooks] = useState([]);

  // Define your base URL (preferably using environment variables)
  const BASE_URL = process.env.BACKEND || 'http://localhost:4000'; // Replace with your actual backend URL
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/books`, {
          method: 'GET',
          credentials: 'include',
        });


        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }

        const data = await response.json();
        setBooks(data.books);
      } catch (error) {
        console.error('Error fetching books:', error);
        alert('Failed to fetch books. Please try again.');
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className={styles.pageContainer}>
      <Sidebar />
      <div className={styles.content}>
        <h2 className={styles.pageTitle}>My Books</h2>
        <div className={styles.booksGrid}>
          {books.map((book) => (
            <div key={book._id} className={styles.bookCard}>
              <img
                src="images/book-cover.png"
                alt={`${book.bookName} cover`}
                className={styles.bookImage}
              />
              <p className={styles.bookTitle}>{book.bookName}</p>
            </div>
          ))}
          <button className={styles.addBookButton}>+</button>
        </div>
      </div>
    </div>
  );
};

export default MyBooksPage;