import pkg from 'pg';
import config from './index.js';
const { Pool } = pkg;

const pool = new Pool({
  connectionString: config.DATABASE_URL,
  // Supabase requires SSL; if using local postgres remove ssl or conditionally set
  ssl: config.DATABASE_URL && config.DATABASE_URL.includes('supabase.co') ? { rejectUnauthorized: false } : false
});

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL (Supabase/db)');
});
pool.on('error', (err) => {
  console.error('❌ Unexpected PG error', err);
});

export default pool;
