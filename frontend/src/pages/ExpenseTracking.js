import React, { useState } from 'react';
import styles from '../styles/expenseTracking.module.css';

const ExpenseTracking = () => {
  const [amount, setAmount] = useState('0.00');
  const [vendor, setVendor] = useState('');
  const [date, setDate] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Daily Expenses');
  const [submitMessage, setSubmitMessage] = useState('');

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectOption = (option) => {
    setSelectedOption(option);
    setIsDropdownOpen(false);
  };

  const handleNumberClick = (num) => {
    setAmount((prev) => (prev === '0.00' ? num.toString() : prev + num));
  };

  const handleClear = () => {
    setAmount('0.00');
  };

  const handleSubmit = () => {
    setSubmitMessage('Submit Successfully');
    setTimeout(() => setSubmitMessage(''), 3000);
  };

  return (
    <>
      <div className={styles.dropdown}>
        <button className={styles.dropdownButton} onClick={toggleDropdown}>
          {selectedOption}
          <img src="/images/down.png" alt="Dropdown Icon" className={styles.dropdownIcon} />
        </button>
        {isDropdownOpen && (
          <div className={styles.dropdownContent}>
            <p onClick={() => selectOption('Daily Expenses')}>Daily Expenses</p>
            <p onClick={() => selectOption('New York Travel Expense')}>New York Travel Expense</p>
            <p onClick={() => selectOption('Korea Travel Expense')}>Korea Travel Expense</p>
          </div>
        )}
      </div>

      <div className={styles.expenseTracking}>
        <div className={styles.categoryButtons}>
          {['Dining', 'Shopping', 'Daily Necessities', 'Transportation', 'Entertainment', 'Housing', 'Travel', 'Other'].map((category) => (
            <button key={category} className={styles.categoryButton}>{category}</button>
          ))}
        </div>

        <div className={styles.expenseInputSection}>
          <input
            type="text"
            placeholder="Enter the transaction vendor name"
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
            className={styles.input}
          />
          <div className={styles.amountDisplay}>${amount}</div>
          <button className={styles.receiptButton}>
            <img src="/images/camera.svg" alt="Camera Icon" className={styles.icon} />
          </button>
        </div>

        <div className={styles.keypadSection}>
          <div className={styles.keypad}>
            {[7, 8, 9, 4, 5, 6, 1, 2, 3, '.', 0].map((num) => (
              <button key={num} onClick={() => handleNumberClick(num)} className={styles.keypadButton}>{num}</button>
            ))}
            <button onClick={handleClear} className={styles.backspaceButton}>
              <img src="/images/backspace.svg" alt="Backspace Icon" className={styles.icon} />
            </button>
          </div>

          <div className={styles.dateSubmitColumn}>
            <input
              type="text"
              placeholder="dd/mm/yy"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={styles.dateInput}
            />
            <button className={styles.submitButton} onClick={handleSubmit}>Submit</button>
          </div>
        </div>

        {submitMessage && (
          <div className={styles.submitMessage}>{submitMessage}</div>
        )}
      </div>
    </>
  );
};

export default ExpenseTracking;
