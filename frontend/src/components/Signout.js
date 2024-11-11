// src/components/Signout.js

import React from 'react';
import axiosInstance from '../utils/axiosConfig'; 

const Signout = ({ setActivePage }) => {
  const handleSignOut = async () => {
    try {
      const response = await axiosInstance.post('/auth/signout');
      alert(response.data.message);
      setActivePage('Signin'); 
    } catch (error) {
      console.error('Error during signout:', error);
      alert('Failed to sign out. Please try again.');
    }
  };

  return (
    <button onClick={handleSignOut}>Sign Out</button>
  );
};

export default Signout;
