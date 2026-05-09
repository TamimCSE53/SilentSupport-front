const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const router = express.Router();

router.get('/users', auth, admin, async (req, res) => {
  const { rows } = await pool.query('SELECT id, email, pseudonym, role, profile_photo, banned_until, created_at FROM users');
  res.json(rows);
});

router.put('/users/:id/ban', auth, admin, async (req, res) => {
  const { days, reason } = req.body;  // 0 = permanent
  const until = days === 0 ? null : new Date(Date.now() + days * 86400000);
  await pool.query('UPDATE users SET banned_until = $1 WHERE id = $2', [until, req.params.id]);
  await pool.query('INSERT INTO bans (user_id, admin_id, reason, banned_until) VALUES ($1,$2,$3,$4)',
    [req.params.id, req.user.id, reason, until]);
  res.json({ success: true });
});

router.put('/users/:id/unban', auth, admin, async (req, res) => {
  await pool.query('UPDATE users SET banned_until = NULL WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

router.get('/posts', auth, admin, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT p.*, u.pseudonym FROM posts p JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC`);
  res.json(rows);
});

router.delete('/posts/:id', auth, admin, async (req, res) => {
  await pool.query('DELETE FROM posts WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

router.get('/reports', auth, admin, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT r.*, p.content AS post_content, u.pseudonym AS reporter
     FROM reports r JOIN posts p ON r.post_id = p.id JOIN users u ON r.reporter_id = u.id
     ORDER BY r.created_at DESC`);
  res.json(rows);
});

router.put('/reports/:id', auth, admin, async (req, res) => {
  const { status } = req.body;
  await pool.query('UPDATE reports SET status = $1 WHERE id = $2', [status, req.params.id]);
  res.json({ success: true });
});

router.get('/analytics', auth, admin, async (req, res) => {
  const totalUsers = await pool.query('SELECT COUNT(*) FROM users');
  const totalPosts = await pool.query('SELECT COUNT(*) FROM posts');
  const totalProfessionals = await pool.query('SELECT COUNT(*) FROM professionals');
  res.json({
    users: totalUsers.rows[0].count,
    posts: totalPosts.rows[0].count,
    professionals: totalProfessionals.rows[0].count
  });
});

router.get('/crisis-keywords', auth, admin, async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM crisis_keywords');
  res.json(rows);
});

router.post('/crisis-keywords', auth, admin, async (req, res) => {
  await pool.query('INSERT INTO crisis_keywords (keyword) VALUES ($1) ON CONFLICT DO NOTHING', [req.body.keyword]);
  res.json({ success: true });
});

router.delete('/crisis-keywords/:id', auth, admin, async (req, res) => {
  await pool.query('DELETE FROM crisis_keywords WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

module.exports = router;