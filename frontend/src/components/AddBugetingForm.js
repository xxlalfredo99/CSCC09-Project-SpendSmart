import React, { useState } from 'react';
import styles from '../styles/Budgeting.module.css';

export function AddBudgetingForm(props) {
  const { relatedBookId, userId, addBudgeting } = props;

  const [budgetingType, setBudgetingType] = useState(null);
  const [goalAmount, setGoalAmount] = useState(null);
  const [refreshTime, setRefreshTime] = useState('Never');

  const handleSubmit = (e) => {
    e.preventDefault();

    addBudgeting(budgetingType, goalAmount, refreshTime, relatedBookId, userId).then(function(){
      e.target.reset();
    });
  };

  return (
    <form className="AddBudgetingForm" onSubmit={handleSubmit}>
      <div className="form-title">Add a budget/goal</div>
      <select
        className="form-element"
        name="type"
        required
        onChange={(e) => setBudgetingType(e.target.value)}
      >
        <option value="" disabled selected>Select budgeting type</option>
        <option value="Goal">Goal</option>
        <option value="Budget">Budget</option>
      </select>
      <input
        type="number"
        className="form-element"
        placeholder="Enter the amount"
        name="content"
        required
        min="0"
        step="0.01"
        onChange={(e) => setGoalAmount(e.target.value)}
      ></input>
      <select
        className="form-element"
        name="refresh"
        required
        onChange={(e) => setRefreshTime(e.target.value)}
      >
        <option value="" disabled selected>Select refreshment time</option>
        <option value="Yearly">Yearly</option>
        <option value="Monthly">Monthly</option>
        <option value="Never">Never</option>
      </select>
      <button type="submit" className="btn">Submit the budget/goal</button>
    </form>
  );
}

export default AddBudgetingForm;