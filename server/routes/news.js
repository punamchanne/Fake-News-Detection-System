const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const History = require('../models/History');
const axios = require('axios');

// @route   POST api/news/predict
// @desc    Predict news status (Real/Fake)
router.post('/predict', async (req, res) => {
    const { newsText, userId } = req.body;
    try {
        // Call ML Service
        const mlRes = await axios.post(`${process.env.ML_SERVICE_URL}/predict`, { text: newsText });
        const { prediction, confidence } = mlRes.data;

        // Save to history if userId is provided
        if (userId) {
            const newHistory = new History({
                userId,
                newsText,
                prediction,
                confidence
            });
            await newHistory.save();
        }

        res.json({ prediction, confidence });
    } catch (err) {
        console.error('ML Service Error:', err.message);
        res.status(500).json({ msg: 'Error calling ML service' });
    }
});

// @route   GET api/news/history
// @desc    Get user history
router.get('/history', auth, async (req, res) => {
    try {
        const history = await History.find({ userId: req.user.id }).sort({ timestamp: -1 });
        res.json(history);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
