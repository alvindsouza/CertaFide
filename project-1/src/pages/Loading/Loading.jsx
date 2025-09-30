import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loading.css';

const Loading = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // This effect runs once when the component mounts.
    // We'll simulate a 2-second verification process.
    const timer = setTimeout(() => {
      // After 2 seconds, navigate to the result page.
      navigate('/result');
    }, 2000); // 2000 milliseconds = 2 seconds

    // This is a cleanup function. It will clear the timer if the
    // user navigates away from the loading screen before it finishes.
    return () => clearTimeout(timer);
  }, [navigate]); // The effect depends on the navigate function.

  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Verifying...</p>
    </div>
  );
};

export default Loading;

