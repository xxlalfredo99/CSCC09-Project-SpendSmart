import React from 'react';
import styles from '../styles/sidebar.module.css';
import { signout } from '../api/api.mjs';

const Sidebar = ({ onNavigate }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoSection}>
        <img src="/images/logo.png" alt="SpendSmart Logo" className={styles.logo} />
      </div>
      <div className={styles.welcomeMessage}>
        <h2>Hi, Ben!</h2>
      </div>
      <nav className={styles.menu}>
        <button onClick={() => onNavigate('Dashboard')} className={styles.menuButton}>Dashboard</button>
        <button onClick={() => onNavigate('ExpenseTracking')} className={styles.menuButton}>Expense Tracking</button>
        <button onClick={() => onNavigate('MyBooks')} className={styles.menuButton}>My Books</button>
        <button onClick={() => onNavigate('Reports')} className={styles.menuButton}>Reports</button>
        <button onClick={() => onNavigate('Budgeting')} className={styles.menuButton}>Budgeting</button>
      </nav>
      <button className={styles.logoutButton} onClick={() => {
        signout().then((err) => {
          if (err.message === "Failed to logout.") {
            alert(err.message);
            return;
          }
          alert(err.message);
          onNavigate('Signin');
        });
      }}>Logout</button>
    </aside>
  );
};

export default Sidebar;