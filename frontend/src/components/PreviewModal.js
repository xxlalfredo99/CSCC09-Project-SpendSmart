// src/components/PreviewModal.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import previewStyles from '../styles/previewModal.module.css';

const PreviewModal = ({ extractedData, loading, setShowPreview }) => {
  const [data, setData] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (extractedData) {
      const enrichedData = extractedData.map(transaction => ({
        // transactionId: uuidv4(), // No need for this line, MongoDB will generate the ID
        relatedBookId: 'DEFAULT_BOOK_ID', // TODO: Replace with actual logic to get relatedBookId
        category: 'Other', // Initialized with "Other"
        tags: [], // Initialized as an empty array
        vendor: transaction.vendor || '',
        amount: transaction.amount || 0.0,
        dateOfTransaction: transaction.date || '',
      }));
      setData(enrichedData);
    }
  }, [extractedData]);

  // Handler to update transaction fields
  const handleChange = (index, field, value) => {
    const updatedData = [...data];
    if (field === 'tags') {
      // Split tags by comma and trim whitespace
      updatedData[index][field] = value.split(',').map(tag => tag.trim()).filter(tag => tag);
    } else {
      updatedData[index][field] = value;
    }
    setData(updatedData);
  };

  const handleDelete = (index) => {
    setData(prevData => prevData.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    // Optional: Validate data before sending
    for (let i = 0; i < data.length; i++) {
      const { vendor, amount, dateOfTransaction, category, relatedBookId } = data[i];
      if (!vendor || !amount || !dateOfTransaction || !category || !relatedBookId) {
        alert(`Please fill out all required fields for transaction ${i + 1}.`);
        return;
      }
      // Additional validation can be added here (e.g., format of date, numerical value for amount)
    }

    setIsSaving(true);
    try {
      // Send POST request for each transaction
      const savePromises = data.map(transaction =>
        axios.post('http://localhost:4000/api/transactions/', transaction, {
          withCredentials: true, // If using cookies for auth
          // Alternatively, include auth headers if using tokens
        })
      );

      await Promise.all(savePromises);
      alert('Transactions saved successfully');
      setShowPreview(false);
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
          <p className={previewStyles.processingMessage}>Processing file, please wait...</p>
        ) : (
          <>
            <h3 className={previewStyles.heading}>Preview Extracted Data</h3>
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
                    <tr key={transaction.transactionId}>
                      <td>
                        <input
                          type="text"
                          value={transaction.vendor}
                          onChange={(e) => handleChange(index, 'vendor', e.target.value)}
                          className={previewStyles.inputField}
                          required
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          value={transaction.amount}
                          onChange={(e) => handleChange(index, 'amount', e.target.value)}
                          className={previewStyles.inputField}
                          required
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={transaction.dateOfTransaction}
                          onChange={(e) => handleChange(index, 'dateOfTransaction', e.target.value)}
                          className={previewStyles.inputField}
                          required
                        />
                      </td>
                      <td>
                        <select
                          value={transaction.category}
                          onChange={(e) => handleChange(index, 'category', e.target.value)}
                          className={previewStyles.inputField}
                          required
                        >
                          <option value="Other">Other</option>
                          <option value="Dining">Dining</option>
                          <option value="Shopping">Shopping</option>
                          <option value="Transportation">Transportation</option>
                          <option value="Utilities">Utilities</option>
                          <option value="Entertainment">Entertainment</option>
                          {/* Add more categories as needed */}
                        </select>
                      </td>
                      <td>
                        <input
                          type="text"
                          value={transaction.tags.join(', ')}
                          onChange={(e) => handleChange(index, 'tags', e.target.value)}
                          className={previewStyles.inputField}
                          placeholder="Enter tags separated by commas"
                        />
                      </td>
                      <td>
                        <button onClick={() => handleDelete(index)} className={previewStyles.deleteButton}>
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
