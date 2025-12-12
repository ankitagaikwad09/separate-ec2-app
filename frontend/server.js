const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();  // Create Express app

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

// POST /register route
app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Call Flask backend using Docker service name
        const response = await axios.post('http://backend:5000/api/register', { name, email, password });

        res.json(response.data); // Send backend response to frontend
    } catch (error) {
        console.error('Error connecting to backend:', error.message);
        if (error.response) console.error('Backend response:', error.response.data);
        res.status(500).json({ error: "Backend error" });
    }
});

// Start server
app.listen(3000, () => console.log('Frontend running on port 3000'));
