import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Welcome from './pages/Welcome/Welcome';
import Login from './pages/Login/Login';
import SignUp from './pages/SignUp/SignUp';
import Home from './pages/Home/Home';
import Upload from './pages/Upload/Upload';
import History from './pages/History/History';
import Result from './pages/Result/Result';
import Layout from './components/Layout';
import ForgotPassword from './pages/ForgotPassword/ForgotPassword';
import EditProfile from './pages/EditProfile/EditProfile';
import Loading from './pages/Loading/Loading';


function App() {
  return (
    <div className="app-container">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/loading" element={<Loading />} />

        {/* Standalone Result Page (No Layout) */}
        <Route path="/result" element={<Result />} />

        {/* Protected Routes with Layout */}
        <Route path="/home" element={<Layout><Home /></Layout>} />
        <Route path="/upload" element={<Layout><Upload /></Layout>} />
        <Route path="/history" element={<Layout><History /></Layout>} />
        <Route path="/profile" element={<Layout><EditProfile /></Layout>} />
      </Routes>
    </div>
  );
}

export default App;

