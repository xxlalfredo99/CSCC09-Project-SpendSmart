'use client'

import  React, { useState, useEffect } from 'react';

import { AddBudgetingForm } from "../components/AddBudgetingForm"
import { Budgeting } from "../components/Budgeting.js"

import { getBudget, getGoal, addBudgeting, deleteBudgeting } from "../api/api.mjs";

const Budgeting = () => {

  const [budget, setBudget] = useState([]);
  const [goal, setGoal] = useState([]);

  useEffect(() => {
    getBudget().then(setBudget);
    getGoal().then(setGoal);
  }, [])

  const refreshBudgetAndGoal = () => {
    getBudget().then(setBudget);
    getGoal().then(setGoal);
  }

  return (
    <>
      <AddBudgetingForm addBudgeting ={(type, limit, reset)=>addBudgeting(type, limit, reset).then(refreshBudgetAndGoal)}/>
      <Budgeting budget={budget} goal={goal} deleteBudgeting={(budgettingId) => deleteBudgeting(budgettingId).then(refreshBudgetAndGoal)}/>
    </>
  );
};

export default Budgeting;