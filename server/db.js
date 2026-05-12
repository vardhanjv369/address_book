const { Pool } = require('pg');

const pool = new Pool({
  user:     process.env.PG_USER,
  host:     process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port:     Number(process.env.PG_PORT) || 5432,
});

const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contacts (
        id        SERIAL PRIMARY KEY,
        name      VARCHAR(255) NOT NULL,
        phone     VARCHAR(50),
        email     VARCHAR(255),
        address   TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);
    console.log('PostgreSQL connected & table ready');
  } catch (err) {
    console.error('DB init error:', err.message);
    process.exit(1);
  }
};

module.exports = { pool, initDB };
