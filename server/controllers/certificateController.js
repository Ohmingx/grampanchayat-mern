const Certificate = require('../models/Certificate');
const Application = require('../models/Application');
const generatePDF = require('../utils/pdfGenerator');
const generateQRCode = require('../utils/qrGenerator');
const path = require('path');
const fs = require('fs');

const generateCertificate = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const application = await Application.findById(applicationId).populate('applicantId');

        if (!application) return res.status(404).json({ message: 'Application not found' });
        if (application.status !== 'approved') return res.status(400).json({ message: 'Application must be approved first' });

        // Check exists
        const existing = await Certificate.findOne({ applicationId });
        if (existing) return res.status(400).json({ message: 'Certificate already generated' });

        // Generate Details
        const certNumber = `GP/${new Date().getFullYear()}/${application.serviceType.toUpperCase()}/${Math.floor(1000 + Math.random() * 9000)}`;
        const verifyLink = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify/${certNumber}`;
        const qrCodeDataUrl = await generateQRCode(verifyLink);

        const pdfFilename = `${certNumber.split('/').join('-')}.pdf`;
        const pdfPath = path.join(__dirname, '../uploads/certificates', pdfFilename);

        // Pass data for PDF
        // Mongoose Map needs to be converted if it is a Map
        const detailsObj = application.formData instanceof Map ? Object.fromEntries(application.formData) : application.formData;

        const certData = {
            type: application.serviceType.toUpperCase(),
            number: certNumber,
            issuedTo: application.applicantId.name,
            date: new Date(),
            details: detailsObj,
            verifyLink
        };

        if (!fs.existsSync(path.dirname(pdfPath))) {
            fs.mkdirSync(path.dirname(pdfPath), { recursive: true });
        }

        await generatePDF(certData, pdfPath, qrCodeDataUrl);

        // Save DB
        const certificate = await Certificate.create({
            applicationId,
            certificateNumber: certNumber,
            certificateType: application.serviceType,
            issuedTo: application.applicantId.name,
            pdfPath: `/uploads/certificates/${pdfFilename}`,
            qrCodeData: qrCodeDataUrl
        });

        res.status(201).json(certificate);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

const getMyCertificates = async (req, res) => {
    try {
        // Find apps by user -> find certs by app Ids
        const applications = await Application.find({ applicantId: req.user._id });
        const appIds = applications.map(app => app._id);

        const certificates = await Certificate.find({ applicationId: { $in: appIds } }).sort({ createdAt: -1 });
        res.json(certificates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllCertificates = async (req, res) => {
    try {
        const certificates = await Certificate.find({}).sort({ createdAt: -1 });
        res.json(certificates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const verifyCertificate = async (req, res) => {
    try {
        const { certificateNumber } = req.params;
        // The slashes might be encoded in URL, verify if express decodes param correctly or if we need to send encoded
        // usually req.params decodes.
        const certificate = await Certificate.findOne({ certificateNumber });

        if (!certificate) return res.status(404).json({ message: 'Certificate Invalid' });

        res.json({
            valid: true,
            certificateNumber: certificate.certificateNumber,
            type: certificate.certificateType,
            issuedTo: certificate.issuedTo,
            issuedDate: certificate.issuedDate
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    generateCertificate,
    getMyCertificates,
    getAllCertificates,
    verifyCertificate
};
