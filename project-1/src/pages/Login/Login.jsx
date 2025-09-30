import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaApple } from 'react-icons/fa';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="auth-container">
      <h1 className="auth-title">Log In</h1>
      <div className="social-buttons">
        <button className="social-btn"><FaGoogle /> Google</button>
        <button className="social-btn"><FaApple /> Apple</button>
      </div>
      <p className="auth-divider">or log in with email</p>
      <form className="auth-form" onSubmit={handleLogin}>
        <input type="email" placeholder="Your email" required />
        <input type="password" placeholder="Password" required />
        {/* Updated this line from <a> to <Link> */}
        <Link to="/forgot-password" className="forgot-password">Forgot password?</Link>
        <button type="submit" className="submit-btn">Log In</button>
      </form>
      <p className="auth-switch">
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
};

export default Login;
