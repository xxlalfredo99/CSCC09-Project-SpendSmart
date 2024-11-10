// src/pages/MyBooks.js

import React, { useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosConfig'; // Import the configured Axios instance
import MyBooks from '../components/MyBooks'; // Ensure this component is correctly implemented
import Sidebar from '../components/Sidebar';
import styles from '../styles/myBooksPage.module.css';

const MyBooksPage = () => {
  const [books, setBooks] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axiosInstance.get('/api/books'); // Relative path; baseURL handles the rest
        setBooks(response.data.books);
      } catch (error) {
        console.error('Error fetching books:', error);
        setErrorMessage('Failed to fetch books. Please try again.');
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className={styles.pageContainer}>
      <Sidebar />
      <div className={styles.content}>
        <h2 className={styles.pageTitle}>My Books</h2>
        {errorMessage && <p className={styles.error}>{errorMessage}</p>}
        <div className={styles.booksGrid}>
          {books.length > 0 ? (
            books.map((book) => (
              <MyBooks key={book._id} book={book} />
            ))
          ) : (
            <p>No books available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBooksPage;
