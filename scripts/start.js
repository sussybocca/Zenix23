const path = require('path');
const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

// Serve static frontend files from the new build folder
app.use(express.static(path.join(__dirname, '../Zenix/Build/dist/frontend')));

// Example API route
app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from Zenix backend!' });
});

// Additional example backend routes can be added here
// They will still be served from Zenix/Build/dist/backend if needed

app.listen(port, () => {
    console.log(`Zenix server running at http://localhost:${port}`);
    console.log(`Serving frontend from Zenix/Build/dist/frontend`);
});
