import { verifyToken } from '../services/supabase.service.js';

/**
 * Expects header: Authorization: Bearer <access_token>
 * Sets req.user to supabase user object
 */
export async function supabaseAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing authorization header' });
  const token = authHeader.split(' ')[1];
  try {
    const user = await verifyToken(token);
    // user contains id, email, user_metadata, etc.
    req.user = user;
    return next();
  } catch (err) {
    console.error('Auth failed:', err.message || err);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
