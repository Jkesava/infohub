const express = require('express');
const router = express.Router();

const quotes = [
    { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
    { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" }
];

router.get('/', (req, res) => {
    const random = Math.floor(Math.random() * quotes.length);
    res.json(quotes[random]);
});

module.exports = router;

