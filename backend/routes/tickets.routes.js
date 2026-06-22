const express = require('express');
const router = express.Router();
const db = require('../config/dbConn');

//get all categories
router.get('/categories', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM category');
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

//create a new ticket
router.post('/', async (req, res, next) => {
  try {
    const { title, description, category_id, meeting_requested, user_id } = req.body;

    if (!title || !description || !category_id || !user_id) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const [result] = await db.query(
      'INSERT INTO ticket (title, description, category_id, user_id, meeting_requested, status) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description, category_id, user_id, meeting_requested ? 1 : 0, 'open']
    );

    res.status(201).json({ success: true, message: 'Ticket created', ticketId: result.insertId });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
