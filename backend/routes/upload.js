const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const path = require('path');

router.post('/', (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ 
        error: err.message || 'File upload failed' 
      });
    }
    
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    
    res.json({
      message: 'File uploaded successfully',
      imageUrl: imageUrl,
      filename: req.file.filename
    });
  });
});

module.exports = router;