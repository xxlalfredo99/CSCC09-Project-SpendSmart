import styles from '../styles/Budgeting.module.css';

export function BudgetCheckingBar(props) {
    const { budget, deleteBudgeting } = props;
    // let percent = ((budget.currentAmount / budget.goalAmount) * 100).toFixed(2);
    let percent = 61;
    // const goalAmount = budget.goalAmount;
    const goalAmount = 500;
  
    return (
      <div className="budgetCheckingBar">
        <div className={styles.rectangle35}>
          <div
            className={styles.filledBar}
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <div className={styles.ofyourbudgetspent}>{percent}% of your budget spent</div>
        <div className={styles.budgetAmount}>${goalAmount}</div>
      </div>
    );
  }

export default BudgetCheckingBar;