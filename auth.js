const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

const generatePseudonym = () => {
  const adjectives = ['Calm','Brave','Silent','Urban','Steady','Gentle'];
  const nouns = ['River','Soul','Seeker','Zen','Wave','Path'];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(10 + Math.random() * 90);
  return adj + noun + num;
};

// Register Student
router.post('/register/student', async (req, res) => {
  try {
    const { email, password } = req.body;
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) return res.status(400).json({ error: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const pseudonym = generatePseudonym();
    await pool.query('INSERT INTO users (email,password,pseudonym,role) VALUES ($1,$2,$3,$4)', [email, hashed, pseudonym, 'student']);
    res.json({ email });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Register Professional
router.post('/register/professional', async (req, res) => {
  try {
    const { email, password, title, experienceYears, consultationFee, bio, specializations, availableDays, languages, sessionType } = req.body;
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) return res.status(400).json({ error: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const pseudonym = generatePseudonym();
    const result = await pool.query('INSERT INTO users (email,password,pseudonym,role) VALUES ($1,$2,$3,$4) RETURNING id', [email, hashed, pseudonym, 'professional']);
    const userId = result.rows[0].id;
    await pool.query(`INSERT INTO professionals (user_id,title,experience_years,consultation_fee,bio,specializations,available_days,languages,session_type) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [userId, title, experienceYears || 0, consultationFee || 0, bio || '', specializations || [], availableDays || [], languages || [], sessionType || 'Virtual']);
    res.json({ email });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(400).json({ error: 'Invalid credentials' });
    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: 'Invalid credentials' });
    if (user.banned_until && new Date(user.banned_until) > new Date()) return res.status(403).json({ error: 'Account suspended' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, email: user.email, pseudonym: user.pseudonym, role: user.role, profile_photo: user.profile_photo } });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Forgot Password
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  const user = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
  if (user.rows.length === 0) return res.status(400).json({ error: 'Email not found' });
  const token = crypto.randomBytes(20).toString('hex');
  const expires = new Date(Date.now() + 3600000); // 1 hour
  await pool.query('INSERT INTO password_resets (user_id, token, expires_at) VALUES ($1,$2,$3)', [user.rows[0].id, token, expires]);
  res.json({ message: 'Reset token generated', token }); // In production: send email
});

// Reset Password
router.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body;
  const result = await pool.query('SELECT * FROM password_resets WHERE token = $1 AND used = false AND expires_at > NOW()', [token]);
  if (result.rows.length === 0) return res.status(400).json({ error: 'Invalid or expired token' });
  const hashed = await bcrypt.hash(newPassword, 10);
  await pool.query('UPDATE users SET password = $1 WHERE id = $2', [hashed, result.rows[0].user_id]);
  await pool.query('UPDATE password_resets SET used = true WHERE token = $1', [token]);
  res.json({ message: 'Password updated' });
});

// Change Password (authenticated)
router.put('/change-password', auth, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await pool.query('SELECT password FROM users WHERE id = $1', [req.user.id]);
  const valid = await bcrypt.compare(currentPassword, user.rows[0].password);
  if (!valid) return res.status(400).json({ error: 'Current password incorrect' });
  const hashed = await bcrypt.hash(newPassword, 10);
  await pool.query('UPDATE users SET password = $1 WHERE id = $2', [hashed, req.user.id]);
  res.json({ message: 'Password changed' });
});

// Delete Account
router.delete('/account', auth, async (req, res) => {
  await pool.query('DELETE FROM users WHERE id = $1', [req.user.id]);
  res.json({ message: 'Account deleted' });
});

// Change Pseudonym
router.put('/change-pseudonym', auth, async (req, res) => {
  const newPseudonym = generatePseudonym();
  await pool.query('UPDATE users SET pseudonym = $1 WHERE id = $2', [newPseudonym, req.user.id]);
  res.json({ pseudonym: newPseudonym });
});

// Upload Photo (base64)
router.post('/upload-photo', auth, async (req, res) => {
  const { photo } = req.body;
  await pool.query('UPDATE users SET profile_photo = $1 WHERE id = $2', [photo, req.user.id]);
  res.json({ photo });
});

module.exports = router;