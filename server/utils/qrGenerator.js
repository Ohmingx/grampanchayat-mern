const QRCode = require('qrcode');

const generateQRCode = async (data) => {
    try {
        return await QRCode.toDataURL(data);
    } catch (err) {
        console.error('QR Gen Error', err);
        throw err;
    }
};

module.exports = generateQRCode;
