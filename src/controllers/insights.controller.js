import pool from '../config/db.js';
import { getPrediction } from '../services/ml.client.js';

/**
 * POST /api/v1/insights/generate
 * body: { userId (optional), payload }
 */
export const generateInsight = async (req, res, next) => {
  try {
    const supaUser = req.user;
    const { userId: bodyUserId, payload } = req.body;

    let userId = bodyUserId;
    if (!userId) {
      const u = await pool.query('SELECT id FROM users WHERE supabase_user_id = $1', [supaUser.id]);
      if (u.rowCount === 0) return res.status(404).json({ error: 'User not found' });
      userId = u.rows[0].id;
    }

    const mlResp = await getPrediction({ userId, payload });
    const { insight_type = 'default', score = null } = mlResp;
    const payloadJson = mlResp.payload || mlResp;

    const result = await pool.query(
      `INSERT INTO insights (user_id, insight_type, payload, score) VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, insight_type, JSON.stringify(payloadJson), score]
    );

    res.status(201).json({ ok: true, insight: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/insights?userId=&from=&to=
 */
export const getInsights = async (req, res, next) => {
  try {
    const supaUser = req.user;
    let { userId, from, to } = req.query;

    if (!userId) {
      const u = await pool.query('SELECT id FROM users WHERE supabase_user_id = $1', [supaUser.id]);
      if (u.rowCount === 0) return res.json([]);
      userId = u.rows[0].id;
    }

    const params = [userId];
    let q = 'SELECT * FROM insights WHERE user_id = $1';

    if (from) {
      params.push(from);
      q += ` AND generated_at >= $${params.length}`;
    }
    if (to) {
      params.push(to);
      q += ` AND generated_at <= $${params.length}`;
    }
    q += ' ORDER BY generated_at DESC LIMIT 200';

    const result = await pool.query(q, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};
