import { BudgetCheckingBar } from "./BudgetCheckingBar";
import { GoalTrackingBar } from "./GoalTrackingBar";
import styles from '../styles/Budgeting.module.css';

export function BudgetingBars(props) {
  const { budget, goal, deleteBudgeting } = props;

  return (
    <div className = "budgetingBars">
      <div className={styles.goaltracking}>Goal Tracking</div>
      <div className="budgetBar">
        {budget === null ? (
          <h2>No budgets added yet, try adding some.</h2>
        ) : (
          <BudgetCheckingBar budget={budget} deleteBudgeting={deleteBudgeting}/>
        )
        }
      </div>
      <div className={styles.budgettracking}>Budget Tracking</div>
      <div className="goalBar">
        {goal === null ? (
          <h2>No goals added yet, try adding some.</h2>
        ) : (
          <GoalTrackingBar goal={goal} deleteBudgeting={deleteBudgeting}/>
        )
        }
      </div>
    </div>
    
    
  );
}

export default BudgetingBars;