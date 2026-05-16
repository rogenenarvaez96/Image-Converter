const sharp = require('sharp');
const heicDecode = require('heic-decode');

/**
 * Service to process the image buffer using sharp
 * @param {Buffer} buffer - Original image buffer
 * @param {String} format - Target format (webp, jpeg, png, etc.)
 * @param {Number} quality - Quality percentage
 * @param {String} originalName - Original filename
 * @returns {Promise<Buffer>} - Converted image buffer
 */
exports.processImage = async (buffer, format, quality, originalName = '') => {
    let instance;

    // Decode HEIC if necessary
    if (originalName.toLowerCase().endsWith('.heic') || originalName.toLowerCase().endsWith('.heif')) {
        const { width, height, data } = await heicDecode({ buffer });
        instance = sharp(data, {
            raw: { width, height, channels: 4 }
        });
    } else {
        instance = sharp(buffer);
    }

    // Apply specific format conversions
    switch (format.toLowerCase()) {
        case 'jpg':
        case 'jpeg':
            instance = instance.jpeg({ quality });
            break;
        case 'png':
            // PNG quality isn't directly analogous to JPEG, but we can set compression level
            instance = instance.png({ quality }); 
            break;
        case 'webp':
            instance = instance.webp({ quality });
            break;
        case 'avif':
            instance = instance.avif({ quality });
            break;
        case 'gif':
            instance = instance.gif();
            break;
        case 'tiff':
            instance = instance.tiff({ quality });
            break;
        default:
            throw new Error(`Unsupported format: ${format}`);
    }

    return await instance.toBuffer();
};
