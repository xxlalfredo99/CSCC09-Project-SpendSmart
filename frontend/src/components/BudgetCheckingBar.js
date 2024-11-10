import styles from '../styles/Budgeting.module.css';

export function BudgetCheckingBar(props) {
    const { budget, deleteBudgeting } = props;
    const percent = ((budget.currentAmount / goalAmount) * 100).toFixed(2);
  
    return (
      <div className="budgetCheckingBar">
        <div className={styles.rectangle35}>budgetCheckingbar</div>
        <div className={styles.budgetAmount}>{percent} of your budget spent</div>
        <div className={styles.ofyourbudgetspent}>${budget.goalAmount}</div>
      </div>
    );
  }

export default BudgetCheckingBar;