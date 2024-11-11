import React, { useState } from 'react';
import { signup } from "../api/api.mjs";
import styles from '../styles/signup.module.css';
import { usePage } from '../context/PageContext'; 

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [duplicatePassword, setDuplicatePassword] = useState('');
  const [age, setAge] = useState('');
  const { setActivePage } = usePage(); 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== duplicatePassword || password === '') {
      alert('Passwords do not match');
      return;
    }

    signup(name, email, password, age).then((res) => {
      e.target.reset();
      if (res.message !== "User created successfully.") {
        alert(res.message);
      } else {
        alert(res.message);
        setActivePage('Signin'); // Use context to change the page
      }
    }).catch((error) => {
      console.error("Signup error:", error);
      alert("An error occurred during signup. Please try again.");
    });
  };

  return (
    <div className={styles.signup}>
      <form className={styles.signUpForm} onSubmit={handleSubmit}>
        <h2 className={styles.formTitle}>Create an Account</h2>
        
        <input
          type="text"
          className={styles.formElement}
          placeholder="Enter your full name"
          name="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        
        <input
          type="email"
          className={styles.formElement}
          placeholder="Enter your e-mail address"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        
        <input
          type="password"
          className={styles.formElement}
          placeholder="Enter your password"
          name="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <input
          type="password"
          className={styles.formElement}
          placeholder="Confirm your password"
          name="password2"
          required
          value={duplicatePassword}
          onChange={(e) => setDuplicatePassword(e.target.value)}
        />
        
        <input
          type="number"
          className={styles.formElement}
          placeholder="Enter your age"
          name="age"
          required
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        
        <button type="submit" className={styles.btn}>Create Account</button>
      </form>
    </div>
  );
};

export default Signup;
