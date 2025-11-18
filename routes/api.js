const express = require('express');
const router = express.Router();
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// Database setup
const dbPath = path.resolve(__dirname, '../db/database.db');
const db = new sqlite3.Database(dbPath);

// Handle registration
router.post('/register', (req, res) => {
    const { name, dob, city, email } = req.body;

    if (!name || !dob || !city || !email) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO participants (name, dob, city, email) VALUES (?, ?, ?, ?)';
    db.run(sql, [name, dob, city, email], function(err) {
        if (err) {
            if (err.code === 'SQLITE_CONSTRAINT') {
                return res.status(409).json({ error: 'Duplicate entry' });
            }
            return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json({ message: 'Registration successful', id: this.lastID });
    });
});

// Pick a winner
router.get('/pick-winner', (req, res) => {
    const sql = 'SELECT * FROM participants ORDER BY RANDOM() LIMIT 1';
    db.get(sql, [], (err, row) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (row) {
            res.json({ winner: row });
        } else {
            res.json({ winner: null });
        }
    });
});

module.exports = router;
