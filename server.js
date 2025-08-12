// server.js
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS for all origins (or specify your mobile IP range)
app.use(cors());

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Endpoint to receive form data + video
app.post('/submit', upload.single('video'), (req, res) => {
  console.log('Received form data:', req.body);
  console.log('Received video file:', req.file);

  res.json({ message: 'Form received successfully!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://<your-ip>:${PORT}/submit`);
});
