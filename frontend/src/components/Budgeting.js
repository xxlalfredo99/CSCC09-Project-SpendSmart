import "./Messages.css";
import { BudgetCheckingBar } from "./BudgetCheckBar";
import { GoalTrackingBar } from "./GoalTrackingBar";

export function Budgetting(props) {
  const { budget, goal, deleteBudgeting } = props;

  return (
    <div className="budget">
      {/* Conditionally render some text if no items exist yet, otherwise
      render the list of items */}
      {budget === NULL ? (
        <h2>No budgets/goals added yet, try adding some.</h2>
      ) : (
        <div className="budgetingBars">
            <BudgetCheckingBar
                key={`budget-${budget._id}`}
                budget={budget}
                deleteBudgeting={deleteBudgeting}
            />
            <GoalTrackingBar
                key={`goal-${goal._id}`}
                goal={goal}
                deleteBudgeting={deleteBudgeting}
            />
        </div>
      )
      }
    </div>
    
  );
}
