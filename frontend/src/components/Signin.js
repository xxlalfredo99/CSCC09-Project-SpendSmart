import React, { useState } from 'react';

const Signin = ({ setActivePage }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    type: 'Native', 
  });

  const [errorMessage, setErrorMessage] = useState(''); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(''); 
    try {
      const response = await fetch('http://localhost:4000/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include',
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Signin failed. Please try again.');
      }
  
      const data = await response.json();
      console.log('Response data:', data); 
  
      if (data.token) {
        localStorage.setItem('token', data.token);
        alert('Signin successful');
        setActivePage('ExpenseTracking');
      } else if (data.message) {
        alert(data.message); 
        setActivePage('ExpenseTracking'); 
      } else {
        throw new Error('Token not received');
      }
    } catch (error) {
      console.error('Error during signin:', error);
      setErrorMessage(error.message || 'Signin failed. Please try again.');
    }
  };

  return (
    <div>
      <h2>Signin</h2>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>} 
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          value={formData.email} 
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          value={formData.password} 
        />
        <button type="submit">Sign In</button>
      </form>
      <button onClick={() => setActivePage('Signup')}>Go to Signup</button>
    </div>
  );
};

export default Signin;