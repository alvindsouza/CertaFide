import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaTrash, FaFilePdf, FaFileImage } from 'react-icons/fa';
import './Upload.css';

const Upload = () => {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(prevFiles => [...prevFiles, ...selectedFiles]);
  };

  const onDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prevFiles => [...prevFiles, ...droppedFiles]);
  }, []);
  
  const removeFile = (fileName) => {
    setFiles(files.filter(f => f.name !== fileName));
  };
  
  const handleVerify = () => {
    if (files.length === 0) {
      alert("Please upload at least one document to verify.");
      return;
    }
    navigate('/loading');
  };

  return (
    <div className="upload-page-container" onDragEnter={onDragEnter} onDragOver={onDragEnter} onDragLeave={onDragLeave} onDrop={onDrop}>
      <div className="upload-top-section">
        <h2 className="page-title">Upload Documents</h2>
        <label htmlFor="file-upload" className={`drop-zone ${isDragging ? 'dragging' : ''}`}>
          <FaCloudUploadAlt className="drop-zone-icon" />
          <p>Drag & drop files or <span className="browse-link">Browse</span></p>
          <span className="supported-formats">Supported formats: JPEG, PNG, PDF</span>
        </label>
        <input id="file-upload" type="file" multiple onChange={handleFileChange} style={{ display: 'none' }} />
      </div>

      {files.length > 0 && (
        <div className="upload-bottom-section">
          <div className="file-list-wrapper">
            <h3>Uploaded ({files.length})</h3>
            {files.map((file, index) => (
              <div key={index} className="file-item">
                {file.type === "application/pdf" ? <FaFilePdf className="file-icon" /> : <FaFileImage className="file-icon" />}
                <span className="file-name">{file.name}</span>
                <button onClick={() => removeFile(file.name)} className="delete-btn"><FaTrash /></button>
              </div>
            ))}
          </div>
          <button onClick={handleVerify} className="verify-btn">Verify Documents</button>
        </div>
      )}
    </div>
  );
};

export default Upload;

