// db.js
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: Number(process.env.DB_POOL_MAX) || 5,  // a small machine only needs a few; a pooled DATABASE_URL fans out beyond that
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 30000              // a sleeping serverless database can take several seconds to wake up
});

// A serverless Postgres (Neon) closes idle connections and may restart. Without this listener, an error on an
// idle pooled connection is an unhandled 'error' event and crashes the whole Node process (and every live game).
pool.on('error', (err) => {
  console.error('[db] idle client error (the pool will reconnect):', err.message);
});

module.exports = pool;
