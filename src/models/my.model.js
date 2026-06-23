const mongoose = require('mongoose');

const mydataSchema = new mongoose.Schema({
    Name: String,
    Phone: Number
});

const mydataModel = mongoose.model('mydata', mydataSchema);

module.exports = mydataModel;