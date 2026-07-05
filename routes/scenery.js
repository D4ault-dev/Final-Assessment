/**
 * routes/scenery.js
 * -----------------------------------------------------------
 * REST API for the nanchang_scenery table.
 * Implements full CRUD:
 *   GET    /api/scenery       -> Read all scenic spots
 *   GET    /api/scenery/:id   -> Read one scenic spot
 *   POST   /api/scenery       -> Create a new scenic spot
 *   PUT    /api/scenery/:id   -> Update an existing scenic spot
 *   DELETE /api/scenery/:id   -> Delete a scenic spot
 * -----------------------------------------------------------
 */

const express = require('express');
const router = express.Router();
const db = require('../config/db');

// ---------- READ: get all scenic spots ----------
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM nanchang_scenery ORDER BY id ASC'
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch scenic spots.' });
  }
});

// ---------- READ: get a single scenic spot by id ----------
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM nanchang_scenery WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Scenic spot not found.' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch scenic spot.' });
  }
});

// ---------- CREATE: add a new scenic spot ----------
router.post('/', async (req, res) => {
  try {
    const { name, introduction, address, opening_time, ticket_price, image_url } = req.body;

    // Basic server-side validation
    if (!name || !introduction || !address || !opening_time || !ticket_price) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    const [result] = await db.query(
      `INSERT INTO nanchang_scenery
        (name, introduction, address, opening_time, ticket_price, image_url)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, introduction, address, opening_time, ticket_price, image_url || null]
    );

    res.status(201).json({
      success: true,
      message: 'Scenic spot added successfully.',
      data: { id: result.insertId, ...req.body }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to add scenic spot.' });
  }
});

// ---------- UPDATE: edit an existing scenic spot ----------
router.put('/:id', async (req, res) => {
  try {
    const { name, introduction, address, opening_time, ticket_price, image_url } = req.body;
    const { id } = req.params;

    if (!name || !introduction || !address || !opening_time || !ticket_price) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    const [result] = await db.query(
      `UPDATE nanchang_scenery
       SET name = ?, introduction = ?, address = ?, opening_time = ?, ticket_price = ?, image_url = ?
       WHERE id = ?`,
      [name, introduction, address, opening_time, ticket_price, image_url || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Scenic spot not found.' });
    }

    res.json({ success: true, message: 'Scenic spot updated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update scenic spot.' });
  }
});

// ---------- DELETE: remove a scenic spot ----------
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM nanchang_scenery WHERE id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Scenic spot not found.' });
    }

    res.json({ success: true, message: 'Scenic spot deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to delete scenic spot.' });
  }
});

module.exports = router;
