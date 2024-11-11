import React from 'react';
import { usePage } from './context/PageContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SigninPage from './pages/Signin';
import SignupPage from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ExpenseTrackingPage from './pages/ExpenseTracking';
import MyBooks from './pages/MyBooks';
import Reports from './pages/Reports';
import Budgeting from './pages/Budgeting';
import styles from './styles/mainContent.module.css';

import {signout} from './api/api.mjs';

function MainContent() {
  const { activePage, setActivePage } = usePage();

  const noSidebarPages = ['Home', 'Signin', 'Signup'];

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
      {!(noSidebarPages.includes(activePage)) && (
        <Sidebar onLogout={() => {
          signout().then((res) => {
            if (res.message === "Failed to logout.") {
              alert(res.message);
              return;
            }
            alert(res.message);
            setActivePage('Home');
            renderPage();
          });
        }} />
      )}

      {(noSidebarPages.includes(activePage)) && (
        <Navbar onNavigate={setActivePage} />
      )}
      
      <main className={styles.mainContent}>{renderPage()}</main>
    </div>
  );
}

export default MainContent;
