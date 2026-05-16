const { processImage } = require('../services/imageService');

/**
 * Controller to handle image conversion request
 */
exports.convertImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image file provided.' });
        }

        const targetFormat = req.body.format || 'webp'; // Default format
        const quality = parseInt(req.body.quality) || 80;

        // Process image directly from RAM buffer
        const convertedBuffer = await processImage(req.file.buffer, targetFormat, quality, req.file.originalname);

        // Map format to correct MIME type
        const mimeTypes = {
            'jpg': 'image/jpeg',
            'jpeg': 'image/jpeg',
            'png': 'image/png',
            'webp': 'image/webp',
            'avif': 'image/avif',
            'gif': 'image/gif',
            'tiff': 'image/tiff'
        };

        const contentType = mimeTypes[targetFormat.toLowerCase()] || `image/${targetFormat}`;

        // Send the buffer directly back to the client
        res.set('Content-Type', contentType);
        res.set('Content-Disposition', `attachment; filename="converted.${targetFormat}"`);
        res.send(convertedBuffer);

    } catch (error) {
        console.error('Error during image conversion:', error);
        res.status(500).json({ error: 'Failed to convert image.', details: error.message });
    }
};
