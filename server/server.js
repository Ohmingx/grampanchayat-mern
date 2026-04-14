const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/members', require('./routes/memberRoutes'));
app.use('/api/contacts', require('./routes/contactRoutes'));
app.use('/api/citizen', require('./routes/citizenRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/certificates', require('./routes/certificateRoutes'));
app.use('/api/taxes', require('./routes/taxRoutes'));
app.use('/api/schemes', require('./routes/schemeRoutes'));
app.use('/api/staff', require('./routes/staffRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/documents', require('./routes/documentRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/awards', require('./routes/awardRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/phonenumbers', require('./routes/phoneNumberRoutes'));

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../client/dist')));

    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, '../client', 'dist', 'index.html'));
    });
} else {
    app.get('/', (req, res) => {
        res.send('API is running...');
    });
}

// Error handling middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
