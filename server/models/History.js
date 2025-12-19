const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Optional for guests, but we only store if logged in
    },
    newsText: {
        type: String,
        required: true
    },
    prediction: {
        type: String,
        enum: ['REAL', 'FAKE'],
        required: true
    },
    confidence: {
        type: Number,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('History', historySchema);
