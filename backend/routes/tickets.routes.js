const express = require('express');
const router = express.Router();
const db = require('../config/dbConn');
const upload = require('../config/upload');

//get all categories
router.get('/categories', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM category');
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

//get all tickets for a user (user_id) or all assigned to an IT staff (assigned_to)
router.get('/', async (req, res, next) => {
  try {
    const { user_id, assigned_to } = req.query;

    if (!user_id && !assigned_to) {
      return res.status(400).json({ success: false, message: 'user_id or assigned_to is required' });
    }

    let rows;
    if (assigned_to) {
      const statusFilter = req.query.status ? 'AND t.status = ?' : '';
      const params = req.query.status ? [assigned_to, req.query.status] : [assigned_to];
      [rows] = await db.query(
        `SELECT t.id, t.title, t.description, t.status, t.meeting_requested, t.updated_at, t.created_at,
                c.name AS category_name, u.name AS client_name,
                r.stars AS rating_stars, r.comment AS rating_comment
         FROM ticket t
         LEFT JOIN category c ON t.category_id = c.id
         LEFT JOIN user u ON t.user_id = u.id
         LEFT JOIN rating r ON r.ticket_id = t.id
         WHERE t.assigned_to = ? ${statusFilter}
         ORDER BY t.created_at DESC`,
        params
      );
    } else {
      [rows] = await db.query(
        `SELECT t.id, t.title, t.description, t.status, t.meeting_requested, t.updated_at, t.created_at,
                c.name AS category_name
         FROM ticket t
         LEFT JOIN category c ON t.category_id = c.id
         WHERE t.user_id = ?
         ORDER BY t.created_at DESC`,
        [user_id]
      );
    }

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

//create a new ticket (auto assigns it to a random IT staff)
router.post('/', async (req, res, next) => {
  try {
    const { title, description, category_id, meeting_requested, user_id } = req.body;

    if (!title || !description || !category_id || !user_id) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const [staffRows] = await db.query("SELECT id FROM user WHERE role = 'it_staff' ORDER BY RAND() LIMIT 1");
    const assigned_to = staffRows.length > 0 ? staffRows[0].id : null;

    const [result] = await db.query(
      'INSERT INTO ticket (title, description, category_id, user_id, assigned_to, meeting_requested, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, description, category_id, user_id, assigned_to, meeting_requested ? 1 : 0, 'open']
    );

    res.status(201).json({ success: true, message: 'Ticket created', ticketId: result.insertId });
  } catch (error) {
    next(error);
  }
});

//get a single ticket with its comments
router.get('/:id', async (req, res, next) => {
  try {
    const [tickets] = await db.query(
      `SELECT t.*, c.name AS category_name, u.name AS user_name,
              r.stars AS rating_stars, r.comment AS rating_comment
       FROM ticket t
       LEFT JOIN category c ON t.category_id = c.id
       LEFT JOIN user u ON t.user_id = u.id
       LEFT JOIN rating r ON r.ticket_id = t.id
       WHERE t.id = ?`,
      [req.params.id]
    );

    if (tickets.length === 0) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    const [comments] = await db.query(
      `SELECT cm.*, u.name AS user_name, u.role AS user_role
       FROM comment cm
       JOIN user u ON cm.user_id = u.id
       WHERE cm.ticket_id = ?
       ORDER BY cm.created_at ASC`,
      [req.params.id]
    );

    const [attachments] = await db.query(
      'SELECT * FROM attachment WHERE ticket_id = ? ORDER BY uploaded_at ASC',
      [req.params.id]
    );

    res.json({ ticket: tickets[0], comments, attachments });
  } catch (error) {
    next(error);
  }
});

//add a comment to a ticket
router.post('/:id/comments', async (req, res, next) => {
  try {
    const { user_id, message } = req.body;

    if (!user_id || !message) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const [result] = await db.query(
      'INSERT INTO comment (ticket_id, user_id, message, created_at) VALUES (?, ?, ?, NOW())',
      [req.params.id, user_id, message]
    );

    const [newComment] = await db.query(
      `SELECT cm.*, u.name AS user_name, u.role AS user_role
       FROM comment cm
       JOIN user u ON cm.user_id = u.id
       WHERE cm.id = ?`,
      [result.insertId]
    );

    res.status(201).json({ comment: newComment[0] });
  } catch (error) {
    next(error);
  }
});

//upload an attachment to a ticket
router.post('/:id/attachments', upload.single('file'), async (req, res, next) => {
  try {
    const { user_id, comment_id } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const [result] = await db.query(
      `INSERT INTO attachment (filename, stored_name, file_path, mime_type, file_size, uploaded_at, user_id, ticket_id, comment_id)
       VALUES (?, ?, ?, ?, ?, NOW(), ?, ?, ?)`,
      [file.originalname, file.filename, file.path, file.mimetype, file.size, user_id, req.params.id, comment_id || null]
    );

    res.status(201).json({
      attachment: {
        id: result.insertId,
        filename: file.originalname,
        stored_name: file.filename,
        file_size: file.size,
        mime_type: file.mimetype,
      }
    });
  } catch (error) {
    next(error);
  }
});

//submit a rating for a ticket
router.post('/:id/rating', async (req, res, next) => {
  try {
    const { user_id, stars, comment } = req.body;

    if (!user_id || !stars) {
      return res.status(400).json({ message: 'user_id and stars are required' });
    }

    await db.query(
      'INSERT INTO rating (ticket_id, user_id, stars, comment) VALUES (?, ?, ?, ?)',
      [req.params.id, user_id, stars, comment || null]
    );

    res.status(201).json({ message: 'Rating submitted' });
  } catch (error) {
    next(error);
  }
});

//close a ticket
router.put('/:id/close', async (req, res, next) => {
  try {
    await db.query(
      "UPDATE ticket SET status = 'closed', updated_at = NOW() WHERE id = ?",
      [req.params.id]
    );
    res.json({ message: 'Ticket closed' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
