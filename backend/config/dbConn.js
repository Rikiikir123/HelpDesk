const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  multipleStatements: true,
});


(async () => {
  try {
    const connection = await db.getConnection();
    await connection.query('USE SISIII2026_89221077');
    console.log('Switched to your personal DB: SISIII2026_89221077');
    connection.release();
  } catch (err) {
    console.error('Failed to switch DB:', err);
  }
})();

module.exports = db;