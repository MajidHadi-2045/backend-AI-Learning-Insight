import pool from '../config/db.js';

/**
 * POST /api/v1/activities
 * body: { activity_type, metadata, duration_seconds }
 * req.user = { id, email, ... } from supabase token
 */
export const addActivity = async (req, res, next) => {
  const { activity_type, metadata, duration_seconds } = req.body;
  const supaUser = req.user;
  if (!supaUser) return res.status(401).json({ error: 'Unauthorized' });

  try {
    // find or create user mapping in local users table by supabase_user_id
    let u = await pool.query('SELECT id FROM users WHERE supabase_user_id = $1', [supaUser.id]);
    let userId;
    if (u.rowCount === 0) {
      const insert = await pool.query(
        `INSERT INTO users (supabase_user_id, email, name)
         VALUES ($1, $2, $3) RETURNING id`,
        [supaUser.id, supaUser.email, supaUser.user_metadata?.full_name || supaUser.email]
      );
      userId = insert.rows[0].id;
    } else {
      userId = u.rows[0].id;
    }

    const result = await pool.query(
      `INSERT INTO activities (user_id, activity_type, metadata, duration_seconds)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, activity_type, metadata ? JSON.stringify(metadata) : null, duration_seconds || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/activities?userId=&from=&to=
 */
export const getActivities = async (req, res, next) => {
  try {
    const supaUser = req.user;
    let { userId, from, to } = req.query;

    if (!userId) {
      const u = await pool.query('SELECT id FROM users WHERE supabase_user_id = $1', [supaUser.id]);
      if (u.rowCount === 0) return res.json([]); // no activities yet
      userId = u.rows[0].id;
    }

    const params = [userId];
    let q = 'SELECT * FROM activities WHERE user_id = $1';

    if (from) {
      params.push(from);
      q += ` AND created_at >= $${params.length}`;
    }
    if (to) {
      params.push(to);
      q += ` AND created_at <= $${params.length}`;
    }
    q += ' ORDER BY created_at DESC LIMIT 200';

    const result = await pool.query(q, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};
