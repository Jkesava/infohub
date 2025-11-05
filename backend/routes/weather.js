const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/', async (req, res) => {
    const { city } = req.query;
    if (!city) return res.status(400).json({ error: 'City is required' });
    try {
        // Real API integration (replace YOUR_API_KEY)
        // const apiKey = process.env.OPENWEATHER_API_KEY;
        // const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        // const response = await axios.get(weatherUrl);
        // return res.json(response.data);

        // Mock data (for demo/testing)
        return res.json({
            city,
            temperature: 27,
            description: 'Sunny',
            icon: '01d'
        });
    } catch (error) {
        return res.status(500).json({ error: 'Unable to fetch weather' });
    }
});

module.exports = router;

