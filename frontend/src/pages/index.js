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
import Navbar from '../components/Navbar';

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

      {(activePage === 'Home' || activePage === 'Signin' || activePage === 'Signup') && (
        <Navbar onNavigate={setActivePage} />
      )}

      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;