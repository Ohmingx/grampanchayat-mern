const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Member = require('./models/Member');
const Event = require('./models/Event');
const Award = require('./models/Award');
const Gallery = require('./models/Gallery');
const Document = require('./models/Document');
const PhoneNumber = require('./models/PhoneNumber');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        await connectDB();

        // Drop collections to clear indexes and data
        try { await User.collection.drop(); } catch (e) { console.log('User collection not found or already dropped'); }
        try { await Member.collection.drop(); } catch (e) { console.log('Member collection not found'); }
        try { await Event.collection.drop(); } catch (e) { console.log('Event collection not found'); }
        try { await Award.collection.drop(); } catch (e) { console.log('Award collection not found'); }
        try { await Gallery.collection.drop(); } catch (e) { console.log('Gallery collection not found'); }
        try { await Document.collection.drop(); } catch (e) { console.log('Document collection not found'); }
        try { await PhoneNumber.collection.drop(); } catch (e) { console.log('PhoneNumber collection not found'); }

        console.log('Collections Dropped & Data Destroyed...');

        const adminUser = await User.create({
            name: 'Admin User',
            username: 'admin',
            mobileNumber: '9999999999',
            password: 'password123',
            isAdmin: true,
            role: 'admin',
            isVerified: true
        });

        console.log('Admin User Created');

        const staffUser = await User.create({
            name: 'Staff Member',
            username: 'staff',
            mobileNumber: '8888888888',
            password: 'staff123',
            role: 'staff',
            isVerified: true
        });

        console.log('Staff User Created');

        const members = await Member.insertMany([
            {
                name: 'Rajesh Patil',
                designation: 'Sarpanch',
                phone: '9876543210',
                termStart: '2020-01-01',
                termEnd: '2025-01-01',
            },
            {
                name: 'Suresh Deshmukh',
                designation: 'Up-Sarpanch',
                phone: '9876543211',
                termStart: '2020-01-01',
                termEnd: '2025-01-01',
            },
            {
                name: 'Kavita Jadhav',
                designation: 'Member',
                phone: '9876543212',
            },
        ]);

        console.log('Members Imported');

        const events = await Event.insertMany([
            {
                title: 'Gram Sabha Meeting',
                description: 'Annual village meeting to discuss development plans.',
                date: '2025-01-26',
                location: 'Grampanchayat Main Hall',
            },
            {
                title: 'Health Camp',
                description: 'Free health checkup camp for all villagers.',
                date: '2024-12-15',
                location: 'Primary School Ground',
            },
        ]);

        console.log('Events Imported');

        const awards = await Award.insertMany([
            {
                title: 'Nirmal Gram Puraskar',
                year: '2022',
                description: 'Awarded for maintaining excellent sanitation standards in the village.',
            },
            {
                title: 'Tantamukti Gaon',
                year: '2021',
                description: 'Awarded for dispute-free village status.',
            },
        ]);

        console.log('Awards Imported');

        const phoneNumbers = await PhoneNumber.insertMany([
            {
                department: 'Administration',
                contactName: 'Grampanchayat Office',
                phoneNumber: '022-12345678',
            },
            {
                department: 'Police',
                contactName: 'Village Police Patil',
                phoneNumber: '9876543210',
            },
            {
                department: 'Health',
                contactName: 'Ambulance',
                phoneNumber: '108',
            },
        ]);

        console.log('Phone Numbers Imported');

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
