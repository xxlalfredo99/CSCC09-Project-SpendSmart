import  React, { useState, useEffect } from 'react';
import styles from '../styles/Budgeting.module.css';

import { AddBudgetingForm } from '../components/AddBugetingForm.js';
import { BudgetingBars } from "../components/Budgeting.js"

import { getBudget, getGoal, addBudgeting, deleteBudgeting, getUserId, getBookId } from "../api/api.mjs";

const Budgeting = () => {

  const [budget, setBudget] = useState(null);
  const [goal, setGoal] = useState(null);
  const [relatedBookId, setRelatedBookId] = useState(null);
  const [userId, setUserId] = useState(null);
  const [showAddBudgetingForm, setAddBudgetingForm] = useState(false);

  useEffect(() => {
    getBookId().then(setRelatedBookId);
    getUserId().then(setUserId);
  }, [])

  useEffect(() => {
    if(relatedBookId){
      getBudget(relatedBookId).then(setBudget);
      getGoal(relatedBookId).then(setGoal);
    }
  }, [])

  const refreshBudgetAndGoal = () => {
    if(relatedBookId){
      getBudget(relatedBookId).then(setBudget);
      getGoal(relatedBookId).then(setGoal);
    }
  }

  const handleAddButtonClick = () => {
    setAddBudgetingForm(!showAddBudgetingForm);
  }

  return (
    <div className={styles.budgeting}>
      <button className={styles.rectangle36} onClick={handleAddButtonClick}>
        {showAddBudgetingForm ? "Back": "Add a budget/goal"}
      </button>
      {showAddBudgetingForm && 
        <AddBudgetingForm relatedBookId={relatedBookId} userId={userId} addBudgeting ={(budgetingType, goalAmount, refreshTime, relatedBookId, userId)=>addBudgeting(budgetingType, goalAmount, refreshTime, relatedBookId, userId).then(refreshBudgetAndGoal)}/>
      }
      {!showAddBudgetingForm && 
        <BudgetingBars budget={budget} goal={goal} deleteBudgeting={(budgetingId) => deleteBudgeting(budgetingId).then(refreshBudgetAndGoal)}/>
      }
    </div>
  );
};

export default Budgeting;