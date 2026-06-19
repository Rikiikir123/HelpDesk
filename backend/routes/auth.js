const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/dbConn');

//register authorization
router.post('/register', async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO user (name, email, password, role, created_at) VALUES (?, ?, ?, ?, NOW())',
      [fullName, email, hashedPassword, 'client']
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

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) return res.status(400).json({ message: 'Invalid credentials' });

  res.json({ message: 'Login successful', user });
});

module.exports = router;
