import React, { useState } from 'react';
import './ImageDisplay.css';

const ImageDisplay = ({ imageData, onUploadNew }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(imageData.imageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/download/${imageData.filename}`);
  };

  return (
    <div className="image-display">
      <h2>Upload Successful!</h2>
      <div className="image-container">
        <img src={imageData.imageUrl} alt="Uploaded" />
      </div>
      
      <div className="image-url">
        <input type="text" value={imageData.imageUrl} readOnly />
        <button 
          className={`share-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopyLink}
        >
          {copied ? '✓ Copied!' : 'Share'}
        </button>
      </div>
      
      <div className="actions">
        <button className="download-btn" onClick={handleDownload}>
          Download
        </button>
        <button className="upload-new-btn" onClick={onUploadNew}>
          Upload New Image
        </button>
      </div>
    </div>
  );
};

export default ImageDisplay;