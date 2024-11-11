
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import previewStyles from '../styles/previewModal.module.css';

// Define your base URL (preferably using environment variables)
const BASE_URL = process.env.BACKEND || 'http://localhost:4000'; // Replace with your actual backend URL

const ensureYearInDate = (dateString) => {
  if (!dateString) return '';

  const yearRegex = /\b\d{4}\b/;

  if (yearRegex.test(dateString)) {
    const parts = dateString.split(/[-/.]/);
    if (parts.length === 3) {
      const [year, month, day] = parts;
      const formattedYear = year.padStart(4, '0');
      const formattedMonth = month.padStart(2, '0');
      const formattedDay = day.padStart(2, '0');
      return `${formattedYear}-${formattedMonth}-${formattedDay}`;
    } else {
      const date = new Date(dateString);
      if (isNaN(date)) return '';
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0'); 
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
  } else {
    const standardizedDate = dateString.replace(/[\/.]/g, '-').trim();

    const parts = standardizedDate.split('-');

    if (parts.length === 2) {
      const [month, day] = parts.map(part => part.padStart(2, '0'));
      return `2024-${month}-${day}`;
    } else if (parts.length === 1) {
      const month = parts[0].padStart(2, '0');
      return `2024-${month}-01`; 
    } else {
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
        relatedBookId: 'DEFAULT_BOOK_ID', 
        category: 'Other', 
        tags: [], 
        vendor: transaction.vendor || '',
        amount: transaction.amount || 0.0,
        dateOfTransaction: transaction.date
          ? ensureYearInDate(transaction.date)
          : '',
      }));
      setData(enrichedData);
    }
  }, [extractedData]);

  const handleChange = (index, field, value) => {
    const updatedData = [...data];
    if (field === 'tags') {
      updatedData[index][field] = value
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag);
    } else if (field === 'dateOfTransaction') {
      updatedData[index][field] = ensureYearInDate(value) || value;
    } else {
      updatedData[index][field] = value;
    }
    setData(updatedData);
  };

  const handleDelete = (index) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };


  const handleSave = async () => {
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
    }

    setIsSaving(true);
    try {
      const response = await axios.post(
        `${BASE_URL}/api/books`,
        { transactions: data },
        {
          withCredentials: true, 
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
