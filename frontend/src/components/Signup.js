import React, { useState } from 'react';
import axios from 'axios';

const Signup = ({ setActivePage }) => {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    password: '',
    age: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4000/auth/signup', {
        ...formData,
        type: 'Native',
      });
      alert('Signup successful');
      setActivePage('Signin');
    } catch (error) {
      console.error('Error during signup:', error);
      alert('Signup failed. Please try again.');
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" onChange={handleChange} />
        <button type="submit">Sign Up</button>
      </form>
      <button onClick={() => setActivePage('Signin')}>Go to Signin</button>
    </div>
  );
};

export default Signup;
