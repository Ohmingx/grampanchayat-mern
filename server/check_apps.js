const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Application = require('./models/Application');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected`);

        const count = await Application.countDocuments();
        console.log(`Total Applications in DB: ${count}`);

        if (count > 0) {
            const apps = await Application.find({}, 'serviceType status applicantId');
            console.log('Sample Apps:', apps);
        }

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

connectDB();
