// Header.jsx
import React from 'react';
import { FaBars, FaBell } from 'react-icons/fa';
import './Header.css';
// Make sure to add your logo SVG to src/assets/logo-icon.svg
import Logo from '../../assets/logo-icon.png'; 

const Header = ({ onMenuClick }) => {
  return (
    <header className="app-header">
      <button onClick={onMenuClick} className="header-btn">
        <FaBars />
      </button>
      <img src={Logo} alt="App Logo" className="header-logo" />
      <button className="header-btn">
        <FaBell />
      </button>
    </header>
  );
};

export default Header;