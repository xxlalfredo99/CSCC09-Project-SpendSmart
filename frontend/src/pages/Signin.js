// src/pages/signin.js
import React from 'react';
import Signin from '../components/Signin';
import { usePage } from '../context/PageContext';

const SigninPage = () => {
  const { setActivePage } = usePage();

  return (
    <div>
      <h1>Welcome to SpendSmart</h1>
      <Signin setActivePage={setActivePage} />
    </div>
  );
};

export default SigninPage;