// index.js
import React, { useState } from 'react';
import Home from './Home';
import Signup from './Signup';
import Signin from './Signin';
import Dashboard from './Dashboard';
import ExpenseTrackingPage from './ExpenseTracking';
import MyBooks from './MyBooks';
import Reports from './Reports';
import Budgeting from './Budgeting';
import Sidebar from '../components/Sidebar';
import styles from '../styles/App.module.css';
import { PageProvider } from '../context/PageContext';
import MainContent from '../MainContent';

function App() {
  const [activePage, setActivePage] = useState('Home');

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <Home />;
      case 'Signup':
          return <Signup onSignupSuccess={() => setActivePage('Signin')} />;
      case 'Signin':
          return <Signin onLoginSuccess={() => setActivePage('Dashboard')} />;
      case 'Dashboard':
        return <Dashboard />;
      case 'ExpenseTracking':
        return <ExpenseTrackingPage />;
      case 'MyBooks':
        return <MyBooks />;
      case 'Reports':
        return <Reports />;
      case 'Budgeting':
        return <Budgeting />;
      default:
        return <Home />;
    }
  };

  const noSidebarPages = ['Home', 'Signin', 'Signup'];

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setActivePage('Signin');
  };

  return (
    <PageProvider>
      <div className={styles.appContainer}>
        <MainContent />
      </div>
    </PageProvider>
  );

}

export default App;