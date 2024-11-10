import  React, { useState, useEffect } from 'react';

import { AddBudgetingForm } from '../components/AddBugetingForm.js';
import { BudgetingBars } from "../components/Budgeting.js"

import { getBudget, getGoal, addBudgeting, deleteBudgeting, getUserBooks } from "../api/api.mjs";

const Budgeting = () => {

  const [budget, setBudget] = useState(null);
  const [goal, setGoal] = useState(null);
  const [books, setBooks] = useState([]);
  const [showAddBudgetingForm, setAddBudgetingForm] = useState(false);

  useEffect(() => {
    getBudget().then(setBudget);
    getGoal().then(setGoal);
    getUserBooks().then(setBooks);
  }, [])

  const refreshBudgetAndGoal = () => {
    getBudget().then(setBudget);
    getGoal().then(setGoal);
  }

  const handleAddButtonClick = () => {
    setAddBudgetingForm(!showAddBudgetingForm);
  }

  return (
    <>
      <button onClick={handleAddButtonClick}>
        {showAddBudgetingForm ? "Back": "Add a budget/goal"}
      </button>
      {showAddBudgetingForm && 
        <AddBudgetingForm addBudgeting ={(budgetingType, goalAmount, refreshTime, relatedBookId, userId)=>addBudgeting(budgetingType, goalAmount, refreshTime, relatedBookId, userId).then(refreshBudgetAndGoal)}/>
      }
      <BudgetingBars budget={budget} goal={goal} deleteBudgeting={(budgetingId) => deleteBudgeting(budgetingId).then(refreshBudgetAndGoal)}/>
    </>
  );
};

export default Budgeting;