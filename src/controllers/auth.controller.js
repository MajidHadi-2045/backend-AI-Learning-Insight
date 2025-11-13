import { verifyToken as supabaseVerify } from '../services/supabase.service.js';

export const verifyToken = async (req, res, next) => {
  const { accessToken } = req.body;
  if (!accessToken) return res.status(400).json({ error: 'accessToken required' });
  try {
    const user = await supabaseVerify(accessToken);
    res.json({ ok: true, user });
  } catch (err) {
    next(err);
  }
};
