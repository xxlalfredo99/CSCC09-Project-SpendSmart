// src/pages/signup.js
import React from 'react';
import Signup from '../components/Signup';
import { usePage } from '../context/PageContext';

const SignupPage = () => {
  const { setActivePage } = usePage();

  return (
    <div>
      <h1>Create Your Account</h1>
      <Signup setActivePage={setActivePage} />
    </div>
  );
};

export default SignupPage;