// src/components/ExpenseTracking.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from '../styles/expenseTracking.module.css';
import PreviewModal from '../components/PreviewModal';
import Sidebar from '../components/Sidebar';

const ExpenseTracking = () => {
  const [amount, setAmount] = useState('0.00');
  const [vendor, setVendor] = useState('');
  const [date, setDate] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null); // Store the entire book object
  const [loading, setLoading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [file, setFile] = useState(null);
  const [selectedTab, setSelectedTab] = useState('Expense'); 
  const [books, setBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null); // Ensure this is defined

  useEffect(() => {
    // Fetch books from backend when component mounts
    const fetchBooks = async () => {
      try {
        const token = localStorage.getItem('token'); // Retrieve the token
        if (!token) {
          alert('Please log in to fetch books.');
          return;
        }

        const response = await axios.get('http://localhost:4000/api/transactions/books', {
          headers: {
            Authorization: `Bearer ${token}`, // Include the token in headers
          },
          withCredentials: false, // Set to true if using cookies
        });

        const fetchedBooks = response.data;

        setBooks(fetchedBooks);

        // Find "Daily Expenses" book if it exists
        const dailyExpensesBook = fetchedBooks.find(book => book.name === 'Daily Expenses');

        if (dailyExpensesBook) {
          setSelectedBook(dailyExpensesBook);
        } else if (fetchedBooks.length > 0) {
          setSelectedBook(fetchedBooks[0]); // Default to first book if "Daily Expenses" doesn't exist
        }
      } catch (error) {
        console.error('Error fetching books:', error);
        alert('Failed to fetch books. Please try again.');
      }
    };

    fetchBooks();
  }, []);

  const toggleDropdown = () => {
    // Only allow dropdown to be toggled if there are multiple books
    if (books.length > 1) {
      setIsDropdownOpen(!isDropdownOpen);
    }
  };

  const selectOption = (book) => {
    setSelectedBook(book);
    setIsDropdownOpen(false);
  };

  const handleNumberClick = (num) => {
    setAmount((prev) => (prev === '0.00' ? num.toString() : prev + num));
  };

  const handleClear = () => {
    setAmount('0.00');
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(prevCategory => (prevCategory === category ? null : category));
  };

  const handleSubmit = () => {
    if (!selectedCategory) {
      alert('Please select a category before submitting.');
      return;
    }
    if (!date) {
      alert('Please enter a date before submitting.');
      return;
    }
    alert('Submit Successfully');
    // Implement submission logic here
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      console.log("File selected:", selectedFile);
      handleUpload(selectedFile);
    }
  };

  const handleUpload = async (selectedFile) => {
    if (!selectedFile) {
      alert('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('document', selectedFile);

    setLoading(true);
    setShowPreview(true);
    console.log("Modal and loading should now be visible.");

    try {
      const token = localStorage.getItem('token'); // Retrieve the token
      if (!token) {
        alert('Please log in to upload files.');
        return;
      }

      const response = await axios.post('http://localhost:4000/api/ocr/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`, // Include token if required
        },
        withCredentials: false, // Set to true if using cookies
      });
      
      console.log("File upload completed, setting extracted data.");
      setExtractedData(response.data.finalData); 
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload and extract data. Please try again.');
    } finally {
      setLoading(false); 
      console.log("Loading set to false.");
    }
  };

  const inputPlaceholder = selectedTab === 'Expense' 
    ? "Enter the transaction vendor name" 
    : "Enter the source of income";

  return (
    <div className={styles.pageLayout}>
      <Sidebar />  
      <div className={styles.dropdown}>
        <button 
          className={styles.dropdownButton} 
          onClick={toggleDropdown}
          disabled={books.length <= 1}
        >
          {selectedBook ? selectedBook.name : 'Select Book'}
          {books.length > 1 && (
            <img src="/images/down.png" alt="Dropdown Icon" className={styles.dropdownIcon} />
          )}
        </button>
        {isDropdownOpen && (
          <div className={styles.dropdownContent}>
            {books.map((book) => (
              <p 
                key={book._id} 
                onClick={() => selectOption(book)}
                className={styles.dropdownItem}
              >
                {book.name}
              </p>
            ))}
          </div>
        )}
      </div>
      <div className={styles.expenseTracking}>
        <div className={styles.titles}>
          <h2
            className={
              selectedTab === 'Expense' ? `${styles.title} ${styles.activeTitle}` : styles.title
            }
            onClick={() => setSelectedTab('Expense')}
          >
            Expense
          </h2>
          <h2
            className={
              selectedTab === 'Income' ? `${styles.title} ${styles.activeTitle}` : styles.title
            }
            onClick={() => setSelectedTab('Income')}
          >
            Income
          </h2>
        </div>
        <div className={styles.innerMainContent}>
          <div className={styles.calculatorContainer}>
            <div className={styles.categoryButtons}>
              {['Dining', 'Shopping', 'Daily Necessities', 'Transportation', 'Entertainment', 'Housing', 'Travel', 'Other'].map((category) => (
                <button
                  key={category}
                  className={
                    selectedCategory === category
                      ? `${styles.categoryButton} ${styles.selectedCategory}`
                      : styles.categoryButton
                  }
                  onClick={() => handleCategoryClick(category)}
                  title={category}
                  aria-label={category}
                >
                  {category.length > 8 ? category.slice(0, 7) + '...' : category} 
                </button>
              ))}
            </div>

            <div className={styles.expenseInputSection}>
              <input
                type="text"
                placeholder={inputPlaceholder} 
                value={vendor}
                onChange={(e) => setVendor(e.target.value)}
                className={styles.input}
              />
              <div className={styles.amountDisplay}>${amount}</div>
              <label className={styles.receiptButton}>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*,application/pdf"
                  style={{ display: 'none' }}
                />
                <img src="/images/camera.svg" alt="Camera Icon" className={styles.icon} />
              </label>
            </div>

            <div className={styles.keypad}>
              {[7, 8, 9, 4, 5, 6, 1, 2, 3, '.', 0].map((num) => (
                <button key={num} onClick={() => handleNumberClick(num)} className={styles.keypadButton}>{num}</button>
              ))}
              <button onClick={handleClear} className={styles.backspaceButton}>
                <img src="/images/backspace.svg" alt="Backspace Icon" className={styles.icon} />
              </button>
            </div>
          </div>

          <div className={styles.submitDateContainer}>
            <input
              type="date"
              placeholder="dd/mm/yy"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={styles.dateInput}
            />
            <button className={styles.submitButton} onClick={handleSubmit}>Submit</button>
          </div>
        </div>

        {showPreview && (
          <PreviewModal
            extractedData={extractedData}
            loading={loading}
            setShowPreview={setShowPreview}
            selectedBook={selectedBook} // Pass the selected book
          />
        )}
      </div>
    </div>
  );
};

export default ExpenseTracking;
