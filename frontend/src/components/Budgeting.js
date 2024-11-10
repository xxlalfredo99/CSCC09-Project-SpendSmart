import { BudgetCheckingBar } from "./BudgetCheckingBar";
import { GoalTrackingBar } from "./GoalTrackingBar";
import styles from '../styles/Budgeting.module.css';

export function BudgetingBars(props) {
  const { budget, goal, deleteBudgeting } = props;

  return (
    <div className = "budgetingBars">
      <div className={styles.goaltracking}>Goal Tracking</div>
      <div className="budgetBar">
          {/* Conditionally render some text if no items exist yet, otherwise
          render the list of items */}
          {budget === null ? (
            <h2>No budgets added yet, try adding some.</h2>
          ) : (
            <BudgetCheckingBar
                    budget={budget}
                    deleteBudgeting={deleteBudgeting}
            />
          )
          }
        </div>
        <div className={styles.budgettracking}>Budget Tracking</div>
        <div className="goalBar">
        {/* Conditionally render some text if no items exist yet, otherwise
        render the list of items */}
        {goal === null ? (
          <h2>No goals added yet, try adding some.</h2>
        ) : (
          <GoalTrackingBar
                  goal={goal}
                  deleteBudgeting={deleteBudgeting}
          />
        )
        }
      </div>
    </div>
    
    
  );
}

export default BudgetingBars;