const express = require('express');
const pool = require('../config/db');
const auth = require('../middleware/auth');
const router = express.Router();

async function getOrCreateConversation(userId) {
  const exist = await pool.query('SELECT * FROM support_conversations WHERE user_id = $1', [userId]);
  if (exist.rows.length > 0) return exist.rows[0];
  const newConv = await pool.query('INSERT INTO support_conversations (user_id) VALUES ($1) RETURNING *', [userId]);
  return newConv.rows[0];
}

router.get('/', auth, async (req, res) => {
  try {
    let convs;
    if (req.user.role === 'student') {
      const conv = await getOrCreateConversation(req.user.id);
      convs = [conv];
    } else {
      const { rows } = await pool.query('SELECT * FROM support_conversations ORDER BY updated_at DESC');
      convs = rows;
    }
    const result = [];
    for (const conv of convs) {
      const { rows: msgs } = await pool.query(
        'SELECT sm.*, u.pseudonym FROM support_messages sm JOIN users u ON sm.sender_id = u.id WHERE sm.conversation_id = $1 ORDER BY sm.created_at ASC',
        [conv.id]
      );
      result.push({ conversation: conv, messages: msgs });
    }
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const { content } = req.body;
    if (req.user.role === 'student') {
      const conv = await getOrCreateConversation(req.user.id);
      const result = await pool.query('INSERT INTO support_messages (conversation_id, sender_id, content) VALUES ($1,$2,$3) RETURNING *',
        [conv.id, req.user.id, content]);
      await pool.query('UPDATE support_conversations SET updated_at = NOW() WHERE id = $1', [conv.id]);
      return res.json(result.rows[0]);
    }
    // Admin/Professional replying to a conversation
    const { conversationId } = req.body;
    if (!conversationId) return res.status(400).json({ error: 'conversationId required' });
    const result = await pool.query('INSERT INTO support_messages (conversation_id, sender_id, content) VALUES ($1,$2,$3) RETURNING *',
      [conversationId, req.user.id, content]);
    await pool.query('UPDATE support_conversations SET updated_at = NOW() WHERE id = $1', [conversationId]);
    res.json(result.rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;