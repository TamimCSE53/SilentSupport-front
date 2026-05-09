const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

// GET user's own posts
router.get('/posts/mine', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT p.*,
        (SELECT COUNT(*) FROM comments WHERE post_id = p.id)::int AS comments_count,
        (SELECT COUNT(*) FROM reactions WHERE post_id = p.id)::int AS reactions_count
       FROM posts p WHERE p.user_id = $1 ORDER BY p.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /posts/mine error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET user's own comments
router.get('/comments/mine', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT c.*, p.content AS post_content FROM comments c
       JOIN posts p ON c.post_id = p.id
       WHERE c.user_id = $1 ORDER BY c.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /comments/mine error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET today's mood
router.get('/mood/today', auth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT mood FROM mood_entries WHERE user_id = $1 AND recorded_at = CURRENT_DATE',
      [req.user.id]
    );
    res.json(result.rows[0] || null);
  } catch (err) {
    console.error('GET /mood/today error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET weekly moods
router.get('/mood/weekly', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT mood, recorded_at FROM mood_entries
       WHERE user_id = $1 AND recorded_at >= CURRENT_DATE - INTERVAL '7 days'`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /mood/weekly error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET user's bookings
router.get('/bookings/mine', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT b.*, u.pseudonym AS professional_name, p.session_type
       FROM bookings b
       JOIN professionals p ON b.professional_id = p.id
       JOIN users u ON p.user_id = u.id
       WHERE b.student_id = $1 ORDER BY b.scheduled_date DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('GET /bookings/mine error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;