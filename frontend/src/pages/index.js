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

function App() {
  const [activePage, setActivePage] = useState('Home');

  const renderPage = () => {
    switch (activePage) {
      case 'Home':
        return <Home />;
      case 'Signup':
        return <Signup />;
      case 'Signin':
        return <Signin />;
      case 'Dashboard':
        return <Dashboard />;
      case 'ExpenseTracking':
        return <ExpenseTrackingPage onNavigate={setActivePage} />;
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
    <div className="App">
      {activePage !== 'Home' && activePage !== 'Signin' && activePage !== 'Signup' && (
        <Sidebar onNavigate={setActivePage} />
      )}

      {activePage === 'Home' && (
        <header className="top-menu">
          <img src="/images/logo.png" alt="SpendSmart Logo" className="logo" />
          <nav>
            <button onClick={() => setActivePage('Home')}>Home</button>
            <button onClick={() => setActivePage('Signup')}>Signup</button>
            <button onClick={() => setActivePage('Signin')}>Signin</button>
            <button onClick={() => setActivePage('ExpenseTracking')} className="temp-button">
              Go to Expense Tracking
            </button>
            <button onClick={() => setActivePage('Budgeting')}>Budgeting</button>
          </nav>
        </header>
      )}

      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;