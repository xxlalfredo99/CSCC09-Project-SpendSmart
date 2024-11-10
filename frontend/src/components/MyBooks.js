import React, { useEffect, useState } from 'react';
import axiosInstance from '../utils/axiosConfig';
import MyBooks from '../components/MyBooks';
import Sidebar from '../components/Sidebar';
import styles from '../styles/myBooksPage.module.css';

const MyBooksPage = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await axiosInstance.get('/api/books', {
          withCredentials: true, 
        });

        setBooks(response.data.books);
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
            <MyBooks key={book._id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyBooksPage;