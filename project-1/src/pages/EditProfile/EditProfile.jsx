import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaShareAlt, FaEye } from 'react-icons/fa';
import './EditProfile.css';

const EditProfile = () => {
  const navigate = useNavigate();

  return (
    <div className="edit-profile-page">
      <div className="profile-header-section">
        <div className="profile-header">
          <button onClick={() => navigate(-1)} className="header-icon-btn">
            <FaArrowLeft />
          </button>
          <h2>Edit Profile</h2>
          <button className="header-icon-btn">
            <FaShareAlt />
          </button>
        </div>
        <div className="picture-section">
          <div className="profile-avatar-large"></div>
          <a href="#" className="change-picture-link">Change Picture</a>
        </div>
      </div>

      <div className="profile-form-section">
        <form className="profile-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input id="username" type="text" defaultValue="NAME" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email I'd</label>
            <input id="email" type="email" defaultValue="xyz@gmail.com" />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input id="phone" type="text" defaultValue="+91 xxxxxx789" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input id="password" type="password" defaultValue="********" />
              <FaEye className="password-icon" />
            </div>
          </div>
          <button type="submit" className="update-btn">Update</button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
