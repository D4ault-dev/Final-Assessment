/**
 * routes/food.js
 * -----------------------------------------------------------
 * REST API for the nanchang_food table.
 * Implements full CRUD:
 *   GET    /api/food       -> Read all food items
 *   GET    /api/food/:id   -> Read one food item
 *   POST   /api/food       -> Create a new food item
 *   PUT    /api/food/:id   -> Update an existing food item
 *   DELETE /api/food/:id   -> Delete a food item
 * -----------------------------------------------------------
 */

const express = require('express');
const router = express.Router();
const db = require('../config/db');

// ---------- READ: get all food items ----------
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM nanchang_food ORDER BY id ASC'
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch food items.' });
  }
});

// ---------- READ: get a single food item by id ----------
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM nanchang_food WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch food item.' });
  }
});

// ---------- CREATE: add a new food item ----------
router.post('/', async (req, res) => {
  try {
    const { name, feature, taste, introduction, recommend_shop, image_url } = req.body;

    if (!name || !feature || !taste || !introduction) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    const [result] = await db.query(
      `INSERT INTO nanchang_food
        (name, feature, taste, introduction, recommend_shop, image_url)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, feature, taste, introduction, recommend_shop || null, image_url || null]
    );

    res.status(201).json({
      success: true,
      message: 'Food item added successfully.',
      data: { id: result.insertId, ...req.body }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to add food item.' });
  }
});

// ---------- UPDATE: edit an existing food item ----------
router.put('/:id', async (req, res) => {
  try {
    const { name, feature, taste, introduction, recommend_shop, image_url } = req.body;
    const { id } = req.params;

    if (!name || !feature || !taste || !introduction) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }

    const [result] = await db.query(
      `UPDATE nanchang_food
       SET name = ?, feature = ?, taste = ?, introduction = ?, recommend_shop = ?, image_url = ?
       WHERE id = ?`,
      [name, feature, taste, introduction, recommend_shop || null, image_url || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }

    res.json({ success: true, message: 'Food item updated successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to update food item.' });
  }
});

// ---------- DELETE: remove a food item ----------
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM nanchang_food WHERE id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Food item not found.' });
    }

    res.json({ success: true, message: 'Food item deleted successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to delete food item.' });
  }
});

module.exports = router;
