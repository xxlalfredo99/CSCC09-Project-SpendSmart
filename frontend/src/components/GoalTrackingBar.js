import styles from '../styles/Budgeting.module.css';

export function GoalTrackingBar(props) {
    const { goal, deleteBudgeting } = props;
    const percent = ((goal.currentAmount / goalAmount) * 100).toFixed(2);
  
    return (
      <div className="goalTrackingBar">
        <div className={styles.rectangle34}>goalTrackingBar</div>
        <div className={styles.goalAmount}>{percent} of your savings goal reached</div>
        <div className={styles.ofyourbudgetspent}>${goal.goalAmount}</div>
      </div>
    );
  }

export default GoalTrackingBar;