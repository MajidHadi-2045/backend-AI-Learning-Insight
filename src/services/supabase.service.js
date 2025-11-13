import { createClient } from '@supabase/supabase-js';
import config from '../config/index.js';

if (!config.SUPABASE_URL || !config.SUPABASE_SERVICE_KEY) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_KEY must be set in env');
}

const supabaseAdmin = createClient(config.SUPABASE_URL, config.SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false }
});

/**
 * verifyToken(accessToken) -> user object
 * Uses Supabase admin client to get user by access token.
 */
export async function verifyToken(accessToken) {
  if (!accessToken) throw new Error('access token required');
  // Supabase SDK: getUser from access token
  const { data, error } = await supabaseAdmin.auth.getUser(accessToken);
  if (error) throw error;
  return data.user;
}

export default { supabaseAdmin, verifyToken };
