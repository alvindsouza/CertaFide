// BottomNav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUpload, FaUser } from 'react-icons/fa';
import './BottomNav.css';

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/home" className="nav-item">
        <FaHome />
        <span>Home</span>
      </NavLink>
      <NavLink to="/upload" className="nav-item">
        <FaUpload />
        <span>Upload</span>
      </NavLink>
      <NavLink to="/profile" className="nav-item"> {/* Update path as needed */}
        <FaUser />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;