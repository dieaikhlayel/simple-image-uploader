import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import './ImageUploader.css';

// Use environment variable for API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const ImageUploader = ({ onUploadSuccess }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const onDrop = useCallback(async (acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      const error = rejectedFiles[0].errors[0];
      if (error.code === 'file-too-large') {
        setError('File size must be less than 2MB');
      } else if (error.code === 'file-invalid-type') {
        setError('Only JPG, PNG, and GIF files are allowed');
      }
      return;
    }

    const file = acceptedFiles[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/api/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      onUploadSuccess(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }, [onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/gif': ['.gif']
    },
    maxSize: 2 * 1024 * 1024, // 2MB
    multiple: false
  });

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      onDrop([file], []);
    }
  };

  return (
    <div className="uploader-container">
      <div 
        {...getRootProps()} 
        className={`dropzone ${isDragActive ? 'active' : ''} ${uploading ? 'uploading' : ''}`}
      >
        <input {...getInputProps()} />
        {uploading ? (
          <div className="loader-container">
            <div className="loader"></div>
            <p>Uploading...</p>
          </div>
        ) : (
          <>
            <div className="upload-icon">📁</div>
            {isDragActive ? (
              <p>Drop the image here...</p>
            ) : (
              <>
                <p>Drag & drop an image here, or click to select</p>
                <p className="file-info">JPG, PNG, GIF (max 2MB)</p>
              </>
            )}
          </>
        )}
      </div>
      
      <div className="or-divider">OR</div>
      
      <input
        type="file"
        id="file-input"
        accept=".jpg,.jpeg,.png,.gif"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      <button 
        className="browse-btn"
        onClick={() => document.getElementById('file-input').click()}
        disabled={uploading}
      >
        Browse Files
      </button>
      
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default ImageUploader;