import React from 'react';
import { usePage } from './context/PageContext';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import SigninPage from './pages/Signin';
import SignupPage from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ExpenseTrackingPage from './pages/ExpenseTracking';
import MyBooks from './pages/MyBooks';
import Reports from './pages/Reports';
import Budgeting from './pages/Budgeting';
import styles from './styles/mainContent.module.css';

function MainContent() {
  const { activePage, setActivePage } = usePage(); 

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <Home />;
      case 'Signin':
        return <SigninPage />; 
      case 'Signup':
        return <SignupPage />; 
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

  return (
    <div className={styles.mainContentContainer}>
      {activePage !== 'Home' && activePage !== 'Signin' && activePage !== 'Signup' && (
        <Sidebar onLogout={() => setActivePage('Signin')} /> 
      )}
      <main className={styles.mainContent}>{renderPage()}</main>
    </div>
  );
}

export default MainContent;
