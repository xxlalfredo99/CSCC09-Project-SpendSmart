import styles from '../styles/Budgeting.module.css';

export function GoalTrackingBar(props) {
    const { goal, deleteBudgeting } = props;
    // let percent = ((goal.currentAmount / goal.goalAmount) * 100).toFixed(2);\
    let percent = 26;
    if (percent < 0)
      percent = 0;
    // const goalAmount = goal.goalAmount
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