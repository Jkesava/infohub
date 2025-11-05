const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const amount = parseFloat(req.query.amount);
    if (isNaN(amount)) return res.status(400).json({ error: "Invalid amount" });

    // Replace these with API-fetched rates if desired
    const USD_RATE = 0.012;
    const EUR_RATE = 0.011;

    res.json({
        INR: amount,
        USD: (amount * USD_RATE).toFixed(2),
        EUR: (amount * EUR_RATE).toFixed(2)
    });
});

module.exports = router;

