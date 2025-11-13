import pool from '../config/db.js';

/**
 * GET /api/v1/users
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT id, supabase_user_id, email, name, role, created_at FROM users ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/v1/users
 * body: { supabase_user_id, email, name, role }
 */
export const createUser = async (req, res, next) => {
  const { supabase_user_id, email, name, role } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO users (supabase_user_id, email, name, role)
       VALUES ($1, $2, $3, $4) RETURNING id, supabase_user_id, email, name, role, created_at`,
      [supabase_user_id || null, email, name, role || 'user']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/v1/users/:id
 */
export const getUserById = async (req, res, next) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT id, supabase_user_id, email, name, role, created_at FROM users WHERE id = $1', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'User not found' });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
};
