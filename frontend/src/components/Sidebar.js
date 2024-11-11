// src/components/Sidebar.js
import React from 'react';
import { usePage } from '../context/PageContext';
import styles from '../styles/sidebar.module.css';
import { signout } from '../api/api.mjs';

const Sidebar = ({ onLogout }) => {
  const { activePage, setActivePage } = usePage();

  const menuItems = [
    { name: 'Dashboard', label: 'Dashboard' },
    { name: 'ExpenseTracking', label: 'Expense Tracking' },
    { name: 'MyBooks', label: 'My Books' },
    { name: 'Reports', label: 'Reports' },
    { name: 'Budgeting', label: 'Budgeting' },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoSection}>
        <img src="/images/logo.png" alt="SpendSmart Logo" className={styles.logo} />
      </div>
      <nav className={styles.menu}>
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`${styles.menuButton} ${
              activePage === item.name ? styles.active : ''
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <button className={styles.logoutButton} onClick={onLogout}>
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;