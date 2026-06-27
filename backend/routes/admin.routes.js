const express = require('express');
const router = express.Router();
const db = require('../config/dbConn');

//get dashboard stats
router.get('/stats', async (req, res, next) => {
  try {
    const [[{ total_tickets }]] = await db.query('SELECT COUNT(*) AS total_tickets FROM ticket');
    const [[{ open_tickets }]] = await db.query("SELECT COUNT(*) AS open_tickets FROM ticket WHERE status = 'open'");
    const [[{ closed_tickets }]] = await db.query("SELECT COUNT(*) AS closed_tickets FROM ticket WHERE status = 'closed'");
    const [[{ total_users }]] = await db.query("SELECT COUNT(*) AS total_users FROM user WHERE role = 'client'");
    const [[{ total_staff }]] = await db.query("SELECT COUNT(*) AS total_staff FROM user WHERE role = 'it_staff'");
    const [[{ avg_rating }]] = await db.query('SELECT ROUND(AVG(stars), 1) AS avg_rating FROM rating');

    res.json({ total_tickets, open_tickets, closed_tickets, total_users, total_staff, avg_rating });
  } catch (error) {
    next(error);
  }
});

//get all users
router.get('/users', async (req, res, next) => {
  try {
    const [rows] = await db.query(
      'SELECT id, name, email, role, created_at FROM user ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

//update a user's role
router.put('/users/:id/role', async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['client', 'it_staff', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    await db.query('UPDATE user SET role = ? WHERE id = ?', [role, req.params.id]);
    res.json({ message: 'Role updated' });
  } catch (error) {
    next(error);
  }
});

//get all IT staff users (for assignment dropdown)
router.get('/staff', async (req, res, next) => {
  try {
    const [rows] = await db.query(
      "SELECT id, name FROM user WHERE role = 'it_staff' ORDER BY name ASC"
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

//get all tickets (admin view)
router.get('/tickets', async (req, res, next) => {
  try {
    const [rows] = await db.query(
      `SELECT t.id, t.title, t.status, t.created_at, t.updated_at, t.assigned_to,
              c.name AS category_name, u.name AS user_name,
              s.name AS assigned_staff_name
       FROM ticket t
       LEFT JOIN category c ON t.category_id = c.id
       LEFT JOIN user u ON t.user_id = u.id
       LEFT JOIN user s ON t.assigned_to = s.id
       ORDER BY t.created_at DESC`
    );
    res.json(rows);
  } catch (error) {
    next(error);
  }
});

//reassign a ticket to a different IT staff member
router.put('/tickets/:id/assign', async (req, res, next) => {
  try {
    const { assigned_to } = req.body;
    await db.query('UPDATE ticket SET assigned_to = ? WHERE id = ?', [assigned_to, req.params.id]);
    res.json({ message: 'Ticket reassigned' });
  } catch (error) {
    next(error);
  }
});

//delete a user
router.delete('/users/:id', async (req, res, next) => {
  try {
    await db.query('DELETE FROM user WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
