// src/components/ExpenseTracking.js

import React, { useState, useEffect } from 'react';
import styles from '../styles/expenseTracking.module.css';
import PreviewModal from '../components/PreviewModal';
import Sidebar from '../components/Sidebar';

// Define your base URL (preferably using environment variables)
const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000'; // Replace with your actual backend URL

const ExpenseTracking = () => {
  // State Variables
  const [amount, setAmount] = useState('0.00');
  const [vendor, setVendor] = useState('');
  const [date, setDate] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [file, setFile] = useState(null);
  const [selectedTab, setSelectedTab] = useState('Expense'); 
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  // Fetch Books on Component Mount
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/books`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // Include Authorization header if required
            // 'Authorization': `Bearer ${token}`,
          },
          credentials: 'include', // Important for sending cookies
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }

        const data = await response.json();

        setBooks(data.books);
        const dailyExpensesBook = data.books.find(book => book.bookName === 'Daily Expenses');
        if (dailyExpensesBook) {
          setSelectedBook(dailyExpensesBook);
        } else if (data.books.length > 0) {
          setSelectedBook(data.books[0]); 
        }
      } catch (error) {
        console.error('Error fetching books:', error);
        alert(`Failed to fetch books: ${error.message}`);
      }
    };

    fetchBooks();
  }, []);

  // Toggle Dropdown Visibility
  const toggleDropdown = () => {
    setIsDropdownOpen(prev => !prev);
  };

  // Handle Book Selection from Dropdown
  const handleSelectBook = (book) => {
    setSelectedBook(book);
    setIsDropdownOpen(false); 
  };

  // Handle Number/Button Clicks for Amount Input
  const handleNumberClick = (num) => {
    setAmount(prev => (prev === '0.00' ? num.toString() : prev + num));
  };

  // Handle Clearing the Amount Input
  const handleClear = () => {
    setAmount('0.00');
  };

  // Handle Category Selection
  const handleCategoryClick = (category) => {
    setSelectedCategory(prevCategory => (prevCategory === category ? null : category));
  };

  // Handle Form Submission
  const handleSubmit = async () => {
    if (!selectedCategory) {
      alert('Please select a category before submitting.');
      return;
    }
    if (!date) {
      alert('Please enter a date before submitting.');
      return;
    }

    // Prepare the data to be submitted
    const expenseData = {
      amount: parseFloat(amount),
      vendor,
      date,
      category: selectedCategory,
      bookId: selectedBook?._id,
      // Add other necessary fields here
    };

    try {
      const response = await fetch(`${BASE_URL}/api/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Include Authorization header if required
          // 'Authorization': `Bearer ${token}`,
        },
        credentials: 'include', // Include cookies if needed
        body: JSON.stringify(expenseData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      alert('Expense submitted successfully!');
      // Reset form fields if needed
      setAmount('0.00');
      setVendor('');
      setDate('');
      setSelectedCategory(null);
      // Optionally, refresh the books or transactions list
    } catch (error) {
      console.error('Error submitting expense:', error);
      alert(`Failed to submit expense: ${error.message}`);
    }
  };

  // Handle File Selection for Upload
  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      console.log("File selected:", selectedFile);
      handleUpload(selectedFile);
    }
  };

  // Handle File Upload and OCR Processing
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
      const response = await fetch(`${BASE_URL}/api/ocr/upload`, {
        method: 'POST',
        body: formData,
        credentials: 'include', // Include cookies if needed
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log("File upload completed, setting extracted data.");
      setExtractedData(data.finalData); 
    } catch (error) {
      console.error('Error uploading file:', error);
      alert(`Failed to upload and extract data: ${error.message}`);
    } finally {
      setLoading(false); 
      console.log("Loading set to false.");
    }
  };

  // Determine Placeholder Text Based on Selected Tab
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
          {selectedBook ? selectedBook.bookName : 'Select Book'}
          {books.length > 1 && (
            <img src="/images/down.png" alt="Dropdown Icon" className={styles.dropdownIcon} />
          )}
        </button>
        {isDropdownOpen && (
          <div className={styles.dropdownContent}>
            {books.map((book) => (
              <p 
                key={book._id} 
                onClick={() => handleSelectBook(book)}
                className={styles.dropdownItem}
              >
                {book.bookName}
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
            selectedBook={selectedBook} 
          />
        )}
      </div>
    </div>
  );
};

export default ExpenseTracking;
