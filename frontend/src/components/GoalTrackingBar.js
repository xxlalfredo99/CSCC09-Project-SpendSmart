import styles from '../styles/Budgeting.module.css';

export function GoalTrackingBar(props) {
    const { goal, deleteBudgeting } = props;
    // const percent = ((goal.currentAmount / budget.goalAmount) * 100).toFixed(2);
    const percent = 26;
    const goalAmount = 2000;
  
    return (
      <div className="goalTrackingBar">
        <div className={styles.rectangle34}>
          <div
            className={styles.filledBar}
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <div className={styles.ofyoursavingsgoalreached}>{percent}% of your savings goal reached</div>
        <div className={styles.goalAmount}>${goalAmount}</div>
      </div>
    );
  }

export default GoalTrackingBar;