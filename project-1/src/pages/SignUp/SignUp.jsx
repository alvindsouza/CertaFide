// SignUp.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaApple } from 'react-icons/fa';
import './SignUp.css'; // You can reuse Login.css or create a new one

const SignUp = () => {
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Create Account</h1>
      <div className="social-buttons">
        <button className="social-btn"><FaGoogle /> Google</button>
        <button className="social-btn"><FaApple /> Apple</button>
      </div>
      <form className="auth-form" onSubmit={handleSignUp}>
        <input type="text" placeholder="Username" required />
        <input type="email" placeholder="Your Email" required />
        <input type="password" placeholder="Password" required />
        <input type="password" placeholder="Confirm Password" required />
        <button type="submit" className="submit-btn">Sign Up</button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default SignUp;