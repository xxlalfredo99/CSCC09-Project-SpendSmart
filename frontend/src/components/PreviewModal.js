// src/components/PreviewModal.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import previewStyles from '../styles/previewModal.module.css';

/**
 * Utility function to ensure the date string includes a year.
 * If the year is missing, it prepends '2024-' to form '2024-MM-DD'.
 * Supports various input formats like 'MM-DD', 'MM/DD', 'MM.DD', etc.
 * Returns the date in 'YYYY-MM-DD' format.
 * 
 * @param {string} dateString - The original date string.
 * @returns {string} - The formatted date string with year.
 */
const ensureYearInDate = (dateString) => {
  if (!dateString) return '';

  // Regular expression to check for a four-digit year
  const yearRegex = /\b\d{4}\b/;

  if (yearRegex.test(dateString)) {
    // Year is present, ensure it's in 'YYYY-MM-DD' format
    const parts = dateString.split(/[-/.]/);
    if (parts.length === 3) {
      const [year, month, day] = parts;
      // Ensure each part has leading zeros if needed
      const formattedYear = year.padStart(4, '0');
      const formattedMonth = month.padStart(2, '0');
      const formattedDay = day.padStart(2, '0');
      return `${formattedYear}-${formattedMonth}-${formattedDay}`;
    } else {
      // Unexpected format, attempt to parse via Date
      const date = new Date(dateString);
      if (isNaN(date)) return '';
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
  } else {
    // Year is missing, default to 2024
    // Replace common delimiters with '-'
    const standardizedDate = dateString.replace(/[\/.]/g, '-').trim();

    const parts = standardizedDate.split('-');

    if (parts.length === 2) {
      // Assume format is MM-DD or DD-MM
      // For simplicity, assume MM-DD
      const [month, day] = parts.map(part => part.padStart(2, '0'));
      return `2024-${month}-${day}`;
    } else if (parts.length === 1) {
      // Only month is provided
      const month = parts[0].padStart(2, '0');
      return `2024-${month}-01`; // Default to the first day of the month
    } else {
      // Unexpected format, default to '2024-01-01'
      return '2024-01-01';
    }
  }
};

const PreviewModal = ({ extractedData, loading, setShowPreview }) => {
  const [data, setData] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (extractedData) {
      const enrichedData = extractedData.map((transaction) => ({
        // MongoDB will generate the ID
        relatedBookId: 'DEFAULT_BOOK_ID', // TODO: Replace with actual logic to get relatedBookId
        category: 'Other', // Initialized with "Other"
        tags: [], // Initialized as an empty array
        vendor: transaction.vendor || '',
        amount: transaction.amount || 0.0,
        dateOfTransaction: transaction.date
          ? ensureYearInDate(transaction.date)
          : '',
      }));
      setData(enrichedData);
    }
  }, [extractedData]);

  /**
   * Handler to update transaction fields.
   * @param {number} index - The index of the transaction in the data array.
   * @param {string} field - The field to update ('vendor', 'amount', 'dateOfTransaction', 'category', 'tags').
   * @param {string|number} value - The new value for the field.
   */
  const handleChange = (index, field, value) => {
    const updatedData = [...data];
    if (field === 'tags') {
      // Split tags by comma and trim whitespace
      updatedData[index][field] = value
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag);
    } else if (field === 'dateOfTransaction') {
      // Ensure the date includes a year
      updatedData[index][field] = ensureYearInDate(value) || value;
    } else {
      updatedData[index][field] = value;
    }
    setData(updatedData);
  };

  /**
   * Handler to delete a transaction.
   * @param {number} index - The index of the transaction to delete.
   */
  const handleDelete = (index) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };

  /**
   * Handler to save all transactions.
   * Performs validation before sending data to the backend.
   */
  const handleSave = async () => {
    // Validate data before sending
    for (let i = 0; i < data.length; i++) {
      const {
        vendor,
        amount,
        dateOfTransaction,
        category,
        relatedBookId,
      } = data[i];
      if (
        !vendor ||
        !amount ||
        !dateOfTransaction ||
        !category ||
        !relatedBookId
      ) {
        alert(`Please fill out all required fields for transaction ${i + 1}.`);
        return;
      }
      // Validate date format
      const dateParts = dateOfTransaction.split('-');
      if (dateParts.length !== 3) {
        alert(`Please enter a valid date in YYYY-MM-DD format for transaction ${i + 1}.`);
        return;
      }
      const [year, month, day] = dateParts;
      const dateObj = new Date(`${year}-${month}-${day}`);
      if (
        dateObj.getFullYear() !== parseInt(year) ||
        dateObj.getMonth() + 1 !== parseInt(month) ||
        dateObj.getDate() !== parseInt(day)
      ) {
        alert(`Please enter a valid date for transaction ${i + 1}.`);
        return;
      }
      // Additional validation can be added here (e.g., numerical value for amount)
    }

    setIsSaving(true);
    try {
      // Send POST request for all transactions in a single request
      const response = await axios.post(
        'http://localhost:4000/api/transactions/save',
        { transactions: data },
        {
          withCredentials: true, // If using cookies for auth
          // Alternatively, include auth headers if using tokens
        }
      );

      if (response.status === 201) {
        alert('Transactions saved successfully');
        setShowPreview(false);
      } else {
        throw new Error('Failed to save transactions');
      }
    } catch (error) {
      console.error('Error saving transactions:', error);
      alert('Failed to save transactions. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Handler to cancel and close the preview modal.
   */
  const handleCancel = () => {
    setShowPreview(false);
  };

  return (
    <div className={previewStyles.modalOverlay}>
      <div className={previewStyles.modalContent}>
        {loading ? (
          <p className={previewStyles.processingMessage}>
            Processing file, please wait...
          </p>
        ) : (
          <>
            <h3 className={previewStyles.heading}>
              Preview Extracted Data
            </h3>
            {data.length > 0 ? (
              <table className={previewStyles.extractedDataTable}>
                <thead>
                  <tr>
                    <th>Vendor</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Category</th>
                    <th>Tags</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((transaction, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          value={transaction.vendor}
                          onChange={(e) =>
                            handleChange(
                              index,
                              'vendor',
                              e.target.value
                            )
                          }
                          className={previewStyles.inputField}
                          required
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          value={transaction.amount}
                          onChange={(e) =>
                            handleChange(
                              index,
                              'amount',
                              parseFloat(e.target.value)
                            )
                          }
                          className={previewStyles.inputField}
                          required
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={transaction.dateOfTransaction}
                          onChange={(e) =>
                            handleChange(
                              index,
                              'dateOfTransaction',
                              e.target.value
                            )
                          }
                          className={previewStyles.inputField}
                          required
                        />
                      </td>
                      <td>
                        <select
                          value={transaction.category}
                          onChange={(e) =>
                            handleChange(
                              index,
                              'category',
                              e.target.value
                            )
                          }
                          className={previewStyles.inputField}
                          required
                        >
                          <option value="Other">Other</option>
                          <option value="Dining">Dining</option>
                          <option value="Shopping">Shopping</option>
                          <option value="Transportation">
                            Transportation
                          </option>
                          <option value="Utilities">Utilities</option>
                          <option value="Entertainment">
                            Entertainment
                          </option>
                          {/* Add more categories as needed */}
                        </select>
                      </td>
                      <td>
                        <input
                          type="text"
                          value={transaction.tags.join(', ')}
                          onChange={(e) =>
                            handleChange(
                              index,
                              'tags',
                              e.target.value
                            )
                          }
                          className={previewStyles.inputField}
                          placeholder="Enter tags separated by commas"
                        />
                      </td>
                      <td>
                        <button
                          onClick={() => handleDelete(index)}
                          className={previewStyles.deleteButton}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No data available.</p>
            )}
            <div className={previewStyles.modalButtons}>
              <button
                onClick={handleSave}
                className={previewStyles.saveButton}
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : 'Save Transactions'}
              </button>
              <button
                onClick={handleCancel}
                className={previewStyles.cancelButton}
                disabled={isSaving}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PreviewModal;
