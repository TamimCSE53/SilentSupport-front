const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { rows } = await pool.query(
    `SELECT u.id AS user_id, u.pseudonym, u.profile_photo, p.*
     FROM professionals p JOIN users u ON p.user_id = u.id`);
  res.json(rows);
});

router.post('/book', auth, async (req, res) => {
  const { professionalId, scheduledDate } = req.body;
  // professionalId is the id from the professionals table, not user_id
  const prof = await pool.query('SELECT user_id FROM professionals WHERE id = $1', [professionalId]);
  if (prof.rows.length === 0) return res.status(404).json({ error: 'Professional not found' });
  await pool.query('INSERT INTO bookings (student_id, professional_id, scheduled_date) VALUES ($1,$2,$3)',
    [req.user.id, professionalId, scheduledDate]);
  // Notify professional
  await pool.query('INSERT INTO notifications (user_id, type, message) VALUES ($1,$2,$3)',
    [prof.rows[0].user_id, 'booking', 'A new consultation has been booked']);
  res.json({ success: true });
});

module.exports = router;