const express = require('express');
const app = express();

const PORT = 3000;

// Home route
app.get('/', (req, res) => {
    res.send('Hello SOIT RGPV! My server is working 🚀');
});
app.get('/about', (req, res) => {
    res.send('I am Aditya, a CSE student learning backend development.');
});
// JSON route
app.get('/api', (req, res) => {
    res.json({
        name: "Aditya Tiwari",
        college: "SOIT RGPV Bhopal",
        branch: "CSE",
        message: "Server running successfully"
    });
});

// start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});