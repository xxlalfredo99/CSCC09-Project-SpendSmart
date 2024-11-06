import { useRef } from "react";
import "./AddMessageForm.css";

export function AddBudgetingForm(props) {
    const { addBudgeting } = props;

  const budgetTypeRef = useRef(null);
  const budgetAmountRef = useRef(null);
  const budgetRefreshRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const type = budgetTypeRef.current.value;
    const amount = budgetAmountRef.current.value;
    const refresh = budgetRefreshRef.current.value;
    addBudgeting(type, amount, refresh).then(function(){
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
        ref={budgetTypeRef}
      >
        <option value="" disabled selected>Select budgeting type</option>
        <option value="goal">Goal</option>
        <option value="budget">Budget</option>
      </select>
      <input
        type="number"
        className="form-element"
        placeholder="Enter the amount"
        name="content"
        required
        ref={budgetAmountRef}
        min="0"
        step="0.01"
      ></input>
      <select
        className="form-element"
        name="refresh"
        required
        ref={budgetRefreshRef}
      >
        <option value="" disabled selected>Select refreshment time</option>
        <option value="yearly">Yearly</option>
        <option value="monthly">Monthly</option>
        <option value="never">Never</option>
      </select>
      <button type="submit" className="btn">Submit the budget/goal</button>
    </form>
  );
}
