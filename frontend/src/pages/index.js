import React, { useState } from 'react';
import Home from './Home';
import Signup from './Signup';
import Signin from './Signin';
import Dashboard from './Dashboard';
import ExpenseTracking from './ExpenseTracking';
import MyBooks from './MyBooks';
import Reports from './Reports';
import Budgeting from './Budgeting';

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
        return <ExpenseTracking />;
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
      <header className="top-menu">
        <img src="/images/logo.png" alt="SpendSmart Logo" className="logo" />
        <nav>
          <button onClick={() => setActivePage('Home')}>Home</button>
          <button onClick={() => setActivePage('Signup')}>Signup</button>
          <button onClick={() => setActivePage('Signin')}>Signin</button>
        </nav>
      </header>
      
      <aside className="side-menu">
        <div className="welcome">Hi, [User's Name]</div>
        <button onClick={() => setActivePage('Dashboard')}>Dashboard</button>
        <button onClick={() => setActivePage('ExpenseTracking')}>Expense Tracking</button>
        <button onClick={() => setActivePage('MyBooks')}>My Books</button>
        <button onClick={() => setActivePage('Reports')}>Reports</button>
        <button onClick={() => setActivePage('Budgeting')}>Budgeting</button>
        <button className="logout" onClick={() => setActivePage('Signin')}>Logout</button>
      </aside>
      
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
