import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../assets/logo-icon.svg'; 
import './Welcome.css'; // Import the dedicated CSS file\

// This is the white logo SVG, defined as a component to avoid import issues.


const WelcomeScreen = () => {
  // 1. Get the navigate function from the hook
  const navigate = useNavigate();

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <img src={Logo} alt="" />
        <h1 className="welcome-title">CertaFide</h1>
      </div>
      <div className="welcome-actions">
        {/* 2. Use the navigate function to go to your routes */}
        <button className="btn btn-primary btn-full" onClick={() => navigate('/signup')}>
          Get Started
        </button>
        <p className="auth-switch-text">
          Already have an account?{' '}
          <span className="link" onClick={() => navigate('/login')}>
            Log in
          </span>
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
