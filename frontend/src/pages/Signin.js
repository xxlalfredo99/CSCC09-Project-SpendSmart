import React, { useState } from 'react';
import { signin } from "../api/api.mjs";
import styles from '../styles/signin.module.css';
import { usePage } from '../context/PageContext'; 

const Signin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setActivePage } = usePage(); 

  const handleSubmit = (e) => {
    e.preventDefault();

    signin(email, password).then(function(res) {
      e.target.reset();
      if (res.message !== "Login successful.") {
        alert(res.message);
      } else {
        alert(res.message);
        setActivePage('Dashboard'); 
      }
    }).catch((error) => {
      console.error("Login error:", error);
      alert("An error occurred during login. Please try again.");
    });
  };

  return (
    <div className={styles.signin}>
      <form className={styles.signInForm} onSubmit={handleSubmit}>
        <div className={styles.formTitle}>Sign In</div>
        <input
          type="email"
          className={styles.formElement}
          placeholder="Enter your e-mail address"
          name="email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className={styles.formElement}
          placeholder="Enter your password"
          name="password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className={styles.btn}>Sign in</button>
      </form>
    </div>
  );
};

export default Signin;
