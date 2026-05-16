const express = require('express');
const router = express.Router();
const multer = require('multer');
const { convertImage } = require('../controllers/convertController');

// Use memory storage to process files purely in RAM without disk I/O
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Route for converting a single image buffer
router.post('/convert', upload.single('image'), convertImage);

module.exports = router;
