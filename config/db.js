/**
 * config/db.js
 * -----------------------------------------------------------
 * Creates and exports a MySQL connection pool.
 * A pool is used (instead of a single connection) so that
 * multiple requests can be handled at the same time without
 * waiting for each other - standard practice for a Node.js
 * + Express + MySQL web application.
 * -----------------------------------------------------------
 */

require('dotenv').config();
const mysql = require('mysql2');

// Create a connection pool using values from the .env file
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'nanchang_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,   // max simultaneous connections
  queueLimit: 0
});

// Use the Promise-based version of the pool so we can use async/await
const promisePool = pool.promise();

// Quick test on startup so students immediately see if the DB is misconfigured
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Failed to connect to MySQL database:', err.message);
    console.error('   -> Check your .env file and make sure MySQL is running.');
  } else {
    console.log('✅ Connected to MySQL database:', process.env.DB_NAME || 'nanchang_db');
    connection.release();
  }
});

module.exports = promisePool;
