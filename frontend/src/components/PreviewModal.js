import React, { useState, useEffect } from 'react';
import previewStyles from '../styles/previewModal.module.css';

const PreviewModal = ({ extractedData, loading, setShowPreview }) => {
  const [data, setData] = useState(extractedData || []);

  useEffect(() => {
    if (extractedData) {
      setData(extractedData);
    }
  }, [extractedData]);

  const handleDelete = (index) => {
    setData(prevData => prevData.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    setShowPreview(false);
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
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((transaction, index) => (
                    <tr key={index}>
                      <td contentEditable suppressContentEditableWarning={true}>{transaction.vendor}</td>
                      <td contentEditable suppressContentEditableWarning={true}>{transaction.amount}</td>
                      <td contentEditable suppressContentEditableWarning={true}>{transaction.date}</td>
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
              <button onClick={handleSave} className={previewStyles.saveButton}>Save Transactions</button>
              <button onClick={handleCancel} className={previewStyles.cancelButton}>Cancel</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PreviewModal;