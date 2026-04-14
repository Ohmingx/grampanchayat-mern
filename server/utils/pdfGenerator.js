const PDFDocument = require('pdfkit');
const fs = require('fs');

const generatePDF = (certificateData, filePath, qrCodeDataUrl) => {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ size: 'A4', margin: 50 });
        const stream = fs.createWriteStream(filePath);

        doc.pipe(stream);

        // Header
        doc.fontSize(25).text('GRAMPANCHAYAT', { align: 'center' });
        doc.fontSize(15).text('OFFICIAL DIGITAL CERTIFICATE', { align: 'center', underline: true });

        doc.moveDown(2);

        // Body
        doc.fontSize(12).text(`Use this QR code to verify validity:`, { align: 'right' });
        doc.image(qrCodeDataUrl, 450, 150, { width: 100 });

        doc.moveDown(4);
        doc.fontSize(14).text(`This is to certify that the details for the following application are verified:`, { align: 'left' });

        doc.moveDown(1);
        doc.fontSize(18).text(`Certificate Type: ${certificateData.type}`, { align: 'left', bold: true });
        doc.text(`Certificate No: ${certificateData.number}`, { align: 'left' });
        doc.text(`Issued To: ${certificateData.issuedTo}`, { align: 'left' });
        doc.text(`Issued Date: ${certificateData.date.toDateString()}`, { align: 'left' });

        doc.moveDown(2);

        doc.fontSize(14).text('ADDITIONAL DETAILS:', { underline: true });
        doc.fontSize(12);

        // Add dynamic form details
        for (const [key, value] of Object.entries(certificateData.details)) {
            doc.text(`${key.toUpperCase()}: ${value}`);
        }

        // Footer
        doc.moveDown(4);
        doc.fontSize(10).text('This is a computer-generated certificate and does not require a physical signature.', { align: 'center' });
        doc.text(`Document Verification Link: ${certificateData.verifyLink}`, { align: 'center', color: 'blue' });

        doc.end();

        stream.on('finish', () => resolve());
        stream.on('error', (err) => reject(err));
    });
};

module.exports = generatePDF;
