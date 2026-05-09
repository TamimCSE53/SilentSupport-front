const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { content, category, image } = req.body;
    const result = await pool.query('INSERT INTO posts (user_id, content, category, image) VALUES ($1,$2,$3,$4) RETURNING *',
      [req.user.id, content, category, image || null]);
    const post = result.rows[0];
    // Emit socket event (will be added later)
    req.app.get('io')?.emit('newPost', post);
    res.json(post);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get feed
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT p.*, u.pseudonym, u.profile_photo,
        (SELECT COUNT(*) FROM comments WHERE post_id = p.id)::int AS comments_count,
        (SELECT COUNT(*) FROM reactions WHERE post_id = p.id)::int AS reactions_count
       FROM posts p JOIN users u ON p.user_id = u.id
       ORDER BY p.created_at DESC`
    );
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get user's own posts
router.get('/mine', auth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT p.*, (SELECT COUNT(*) FROM comments WHERE post_id = p.id)::int AS comments_count,
      (SELECT COUNT(*) FROM reactions WHERE post_id = p.id)::int AS reactions_count
     FROM posts p WHERE p.user_id = $1 ORDER BY p.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

// Like/React
router.post('/:id/react', auth, async (req, res) => {
  try {
    const { type } = req.body;  // 'like', 'love', 'support'
    await pool.query('INSERT INTO reactions (post_id, user_id, type) VALUES ($1,$2,$3) ON CONFLICT (post_id, user_id) DO UPDATE SET type = $3',
      [req.params.id, req.user.id, type]);
    // Notify post owner
    const post = await pool.query('SELECT user_id FROM posts WHERE id = $1', [req.params.id]);
    if (post.rows.length > 0 && post.rows[0].user_id !== req.user.id) {
      await pool.query('INSERT INTO notifications (user_id, type, message, related_post_id) VALUES ($1,$2,$3,$4)',
        [post.rows[0].user_id, 'reaction', 'Someone reacted to your post', req.params.id]);
    }
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { content } = req.body;
    const result = await pool.query('INSERT INTO comments (post_id, user_id, content) VALUES ($1,$2,$3) RETURNING *',
      [req.params.id, req.user.id, content]);
    const comment = result.rows[0];
    // Notify post owner
    const post = await pool.query('SELECT user_id FROM posts WHERE id = $1', [req.params.id]);
    if (post.rows.length > 0 && post.rows[0].user_id !== req.user.id) {
      await pool.query('INSERT INTO notifications (user_id, type, message, related_post_id) VALUES ($1,$2,$3,$4)',
        [post.rows[0].user_id, 'comment', 'Someone commented on your post', req.params.id]);
    }
    res.json(comment);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Save post
router.post('/:id/save', auth, async (req, res) => {
  await pool.query('INSERT INTO saved_posts (user_id, post_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [req.user.id, req.params.id]);
  res.json({ success: true });
});

// Unsave post
router.delete('/:id/save', auth, async (req, res) => {
  await pool.query('DELETE FROM saved_posts WHERE user_id = $1 AND post_id = $2', [req.user.id, req.params.id]);
  res.json({ success: true });
});

// Get saved posts
router.get('/saved', auth, async (req, res) => {
  const { rows } = await pool.query(
    `SELECT p.*, u.pseudonym FROM posts p
     JOIN saved_posts s ON p.id = s.post_id
     JOIN users u ON p.user_id = u.id
     WHERE s.user_id = $1 ORDER BY s.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
});

// Delete post
router.delete('/:id', auth, async (req, res) => {
  const post = await pool.query('SELECT user_id FROM posts WHERE id = $1', [req.params.id]);
  if (post.rows.length === 0) return res.status(404).json({ error: 'Not found' });
  if (post.rows[0].user_id !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ error: 'Unauthorized' });
  await pool.query('DELETE FROM posts WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

// Report post
router.post('/:id/report', auth, async (req, res) => {
  const { reason } = req.body;
  await pool.query('INSERT INTO reports (reporter_id, post_id, reason) VALUES ($1,$2,$3)', [req.user.id, req.params.id, reason]);
  res.json({ success: true });
});

module.exports = router;