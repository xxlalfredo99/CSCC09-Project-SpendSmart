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
    <form className={styles.rectangle37} onSubmit={handleSubmit}>
      <div className={styles.type}>Type</div>
      <select
        className={styles.rectangle38}
        name="type"
        required
        onChange={(e) => setBudgetingType(e.target.value)}
      >
        <option className={styles.never} value="" disabled selected>Select budgeting type</option>
        <option className={styles.never} value="Goal">Goal</option>
        <option className={styles.never} value="Budget">Budget</option>
      </select>
      <div className={styles.amount}>Amount</div>
      <input
        className={styles.rectangle40}
        type="number"
        placeholder="Enter the amount"
        name="content"
        required
        min="0"
        step="0.01"
        onChange={(e) => setGoalAmount(e.target.value)}
      ></input>
      <div className={styles.refreshtime}>Refresh Time</div>
      <select
        className={styles.rectangle43}
        name="refresh"
        required
        onChange={(e) => setRefreshTime(e.target.value)}
      >
        <option value="" disabled selected>Select refreshment time</option>
        <option value="Yearly">Yearly</option>
        <option value="Monthly">Monthly</option>
        <option value="Never">Never</option>
      </select>
      <button className={styles.rectangle39} type="submit">Submit the budget/goal</button>
    </form>
  );
}

export default AddBudgetingForm;