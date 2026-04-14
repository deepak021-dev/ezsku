const mongoos = require('mongoose');

const connectDB = async () => {
    try {
        const dbURL = process.env.MONGO_URL;

        await mongoos.connect(dbURL, {});

        console.log('MongoDB cannected');


    } catch (error) {
        console.error('MongoDB connection failed', error);

        process.exit(1)
    }
};


module.exports = connectDB;