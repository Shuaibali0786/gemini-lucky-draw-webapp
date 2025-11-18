const express = require('express');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const apiRoutes = require('./routes/api');

const app = express();
const PORT = 3000;

// Database initialization
const dbPath = path.resolve(__dirname, 'db/database.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        const initSQL = fs.readFileSync(path.resolve(__dirname, 'db/init.sql'), 'utf8');
        db.exec(initSQL, (err) => {
            if (err) {
                console.error('Error initializing database', err.message);
            } else {
                console.log('Database initialized.');
            }
        });
    }
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api', apiRoutes);

// Root route serves the index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
