// Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUpload, FaHistory } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-greeting">
        <h2>Hello, Welcome!</h2>
      </div>
      <div className="home-actions">
        <Link to="/upload" className="action-btn">
          <FaUpload /> Upload Documents
        </Link>
        <button className="action-btn">
          <FaUpload /> Bulk Upload
        </button>
        <Link to="/history" className="action-btn">
          <FaHistory /> Verification History
        </Link>
      </div>
      <div className="previously-uploaded">
        <h3>Previously Uploaded Document</h3>
        <div className="document-carousel">
          {/* Add dummy images or map over real data */}
          <div className="doc-item"></div>
          <div className="doc-item"></div>
          <div className="doc-item"></div>
        </div>
      </div>
    </div>
  );
};

export default Home;