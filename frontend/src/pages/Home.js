// src/pages/Home.js
import React from 'react';
import { usePage } from '../context/PageContext';

const Home = () => {
  const { setActivePage } = usePage();

  return (
    <div>
      <h1>Welcome to SpendSmart</h1>
      <button onClick={() => setActivePage('Signin')}>Sign In</button>
      <button onClick={() => setActivePage('Signup')}>Sign Up</button>
    </div>
  );
};

export default Home;