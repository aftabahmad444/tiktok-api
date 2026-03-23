// index.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middlewares (اگر ضرورت ہو تو JSON request handle کرنے کے لیے)
app.use(express.json());

// Basic API route
app.get('/', (req, res) => {
    res.send('API is working!');
});

// Example: TikTok downloader route
app.get('/tiktok', (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) {
        return res.status(400).send({ error: 'Video URL is required' });
    }
    // یہاں آپ TikTok video download logic ڈال سکتے ہیں
    res.send({ message: 'Video URL received', url: videoUrl });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});