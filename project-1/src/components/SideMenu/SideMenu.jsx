// SideMenu.jsx
import React from 'react';
import { FaPaperPlane, FaStar, FaQuestionCircle, FaBell, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './SideMenu.css';

const SideMenu = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    onClose();
    navigate('/login');
  };

  return (
    <>
      <div className={`side-menu-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}></div>
      <div className={`side-menu ${isOpen ? 'open' : ''}`}>
        <div className="profile-header">
          <div className="avatar"></div>
          <h4>John, 20</h4>
          <p>Student</p>
        </div>
        <ul className="menu-links">
          <li><FaPaperPlane /> Send Feedback</li>
          <li><FaStar /> Rate Our App</li>
          <li><FaQuestionCircle /> View Support</li>
          <li><FaBell /> Notification</li>
        </ul>
        <div className="logout-section">
          <button onClick={handleLogout}><FaSignOutAlt /> Log out</button>
        </div>
      </div>
    </>
  );
};

export default SideMenu;