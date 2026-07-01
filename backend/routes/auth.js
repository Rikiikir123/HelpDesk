const express = require('express');
const router = express.Router();
const db = require('../config/dbConn');

//register authorization
router.post('/register', async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO user (name, email, password, role, created_at) VALUES (?, ?, ?, ?, NOW())',
      [fullName, email, password, 'client']
    );

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ 
      message: 'Server error during registration', 
      error: err.sqlMessage || err.message 
    });
  }
});


//login authorization
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const [users] = await db.query('SELECT * FROM user WHERE email = ?', [email]);

  if (users.length === 0) return res.status(400).json({ message: 'Invalid credentials' });

  const user = users[0];

  if (password !== user.password) return res.status(400).json({ message: 'Invalid credentials' });

  res.json({ message: 'Login successful', user });
});

//update profile
router.put('/profile', async (req, res) => {
  const { id, name, email, password } = req.body;

  if (!id || !name || !email) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    if (password) {
      await db.query('UPDATE user SET name = ?, email = ?, password = ? WHERE id = ?', [name, email, password, id]);
    } else {
      await db.query('UPDATE user SET name = ?, email = ? WHERE id = ?', [name, email, id]);
    }

    const [users] = await db.query('SELECT id, name, email, role FROM user WHERE id = ?', [id]);
    res.json({ message: 'Profile updated', user: users[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;