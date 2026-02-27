import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ImageDisplay from './components/ImageDisplay';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleUploadSuccess = (imageData) => {
    setUploadedImage(imageData);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode');
  };

  const handleUploadNew = () => {
    setUploadedImage(null);
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <h1>Simple Image Uploader</h1>
      {!uploadedImage ? (
        <ImageUploader onUploadSuccess={handleUploadSuccess} />
      ) : (
        <ImageDisplay 
          imageData={uploadedImage} 
          onUploadNew={handleUploadNew}
        />
      )}
    </div>
  );
}

export default App;