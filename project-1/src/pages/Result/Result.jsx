import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaFilePdf, FaDownload, FaHome } from 'react-icons/fa';
import './Result.css';

const Result = () => {
  const navigate = useNavigate();

  return (
    <div className="result-page-fullscreen-container">
      {/* Verification Status */}
      <div className="verification-status-result">
        <FaShieldAlt className="shield-icon-result" />
        <h2 className="verified-text-result">Document Verified</h2>
      </div>

      {/* Go to Home Button */}
      <button onClick={() => navigate('/home')} className="go-home-btn">
        <FaHome style={{ marginRight: '8px' }} /> Go to Home
      </button>
    </div>
  );
};

export default Result;

