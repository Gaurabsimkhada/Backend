const mongoose = require('mongoose');
async function connectDB() {
    try {
        await mongoose.connect("mongodb://db:oooDHWoyw3d4ME1o@ac-yxypbtb-shard-00-00.3vbf8hf.mongodb.net:27017,ac-yxypbtb-shard-00-01.3vbf8hf.mongodb.net:27017,ac-yxypbtb-shard-00-02.3vbf8hf.mongodb.net:27017/?ssl=true&replicaSet=atlas-5iov3m-shard-0&authSource=admin&appName=firstbackend");
        console.log("DB connected successfully");
    } catch (error) {
        console.error("DB connection failed:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;

