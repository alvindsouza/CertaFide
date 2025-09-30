// History.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaDownload } from 'react-icons/fa';
import './History.css';

const History = () => {
  const navigate = useNavigate();
  
  // Dummy data
  const historyItems = [
    { doc: 'Degree_Cert.pdf', date: '2025-09-29' },
    { doc: 'Marksheet.pdf', date: '2025-09-28' },
    { doc: 'Transcript.pdf', date: '2025-09-27' },
    { doc: 'Internship_Cert.pdf', date: '2025-09-26' },
  ];

  return (
    <div className="history-container">
      <div className="history-header">
        <button onClick={() => navigate(-1)} className="back-btn"><FaArrowLeft /></button>
        <h2>Verification History</h2>
      </div>
      <div className="history-table">
        <div className="table-header">
          <span>Document</span>
          <span>Date Verified</span>
          <span><FaDownload /></span>
        </div>
        <div className="table-body">
          {historyItems.map((item, index) => (
            <div key={index} className="table-row">
              <span>{item.doc}</span>
              <span>{item.date}</span>
              <button className="download-btn"><FaDownload /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default History;