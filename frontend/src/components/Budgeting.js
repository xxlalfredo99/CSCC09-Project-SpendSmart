import "./Messages.css";
import { BudgetCheckingBar } from "./BudgetCheckBar";
import { GoalTrackingBar } from "./GoalTrackingBar";

export function Budgetting(props) {
  const { budget, goal, deleteBudgeting } = props;

  return (
    <div classname = "budgetingBars">
      <div className="budgetBar">
          {/* Conditionally render some text if no items exist yet, otherwise
          render the list of items */}
          {budget === NULL ? (
            <h2>No budgets added yet, try adding some.</h2>
          ) : (
            <BudgetCheckingBar
                    key={`budget-${budget._id}`}
                    budget={budget}
                    deleteBudgeting={deleteBudgeting}
            />
          )
          }
        </div>
        <div className="goalBar">
        {/* Conditionally render some text if no items exist yet, otherwise
        render the list of items */}
        {goal === NULL ? (
          <h2>No goals added yet, try adding some.</h2>
        ) : (
          <GoalTrackingBar
                  key={`goal-${goal._id}`}
                  goal={goal}
                  deleteBudgeting={deleteBudgeting}
          />
        )
        }
      </div>
    </div>
    
    
  );
}
