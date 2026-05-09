const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { mood } = req.body;
  await pool.query('INSERT INTO mood_entries (user_id, mood, recorded_at) VALUES ($1,$2,CURRENT_DATE) ON CONFLICT (user_id, recorded_at) DO UPDATE SET mood = $2',
    [req.user.id, mood]);
  res.json({ success: true });
});

router.get('/today', auth, async (req, res) => {
  const result = await pool.query('SELECT mood FROM mood_entries WHERE user_id = $1 AND recorded_at = CURRENT_DATE', [req.user.id]);
  res.json(result.rows[0] || null);
});

router.get('/weekly', auth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT mood, COUNT(*)::int AS count FROM mood_entries
     WHERE user_id = $1 AND recorded_at >= CURRENT_DATE - INTERVAL '7 days'
     GROUP BY mood`, [req.user.id]);
  res.json(rows);
});

module.exports = router;