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

//get all tickets for a user
router.get('/', async (req, res, next) => {
  try {
    const { user_id } = req.query;
    if (!user_id) {
      return res.status(400).json({ success: false, message: 'user_id is required' });
    }

    const [rows] = await db.query(
      `SELECT t.id, t.title, t.description, t.status, t.meeting_requested, t.updated_at, t.created_at,
              c.name AS category_name
       FROM ticket t
       LEFT JOIN category c ON t.category_id = c.id
       WHERE t.user_id = ?
       ORDER BY t.created_at DESC`,
      [user_id]
    );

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
