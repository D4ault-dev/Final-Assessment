/**
 * server.js
 * -----------------------------------------------------------
 * Main entry point for the "Discover Nanchang City" website.
 * Sets up the Express app, connects the API routes, and serves
 * the static front-end files from the /public folder.
 * -----------------------------------------------------------
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const sceneryRoutes = require('./routes/scenery');
const foodRoutes = require('./routes/food');

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Middleware ----------
app.use(cors());                          // allow cross-origin requests (useful in dev)
app.use(express.json());                  // parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // parse form-encoded bodies
app.use(express.static(path.join(__dirname, 'public'))); // serve HTML/CSS/JS

// ---------- API Routes (CRUD) ----------
app.use('/api/scenery', sceneryRoutes);   // scenic spot CRUD endpoints
app.use('/api/food', foodRoutes);         // local food CRUD endpoints

// ---------- Fallback: send index.html for the root ----------
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------- 404 handler for unknown API routes ----------
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});

// ---------- Start server ----------
app.listen(PORT, () => {
  console.log(`Discover Nanchang City server running at http://localhost:${PORT}`);
});
