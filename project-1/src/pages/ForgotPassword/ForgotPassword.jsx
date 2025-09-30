import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLock } from 'react-icons/fa';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add logic to send password reset email
    console.log("Password reset link sent!");
    // Navigate back to login after showing a confirmation message
    alert("A password reset link has been sent to your email.");
    navigate('/login');
  };

  return (
    <div className="forgot-password-container">
      <h1 className="auth-title">Forgot Password</h1>

      <div className="icon-background">
        <div className="icon-circle">
          <FaLock />
        </div>
      </div>

      <p className="info-text">
        Enter your email below to receive your password reset instructions
      </p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <input type="email" placeholder="Your email" required />
        <button type="submit" className="submit-btn">Send Password</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
