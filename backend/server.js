const express = require('express');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({
  host: process.env.DB_HOST || 'database',
  user: process.env.DB_USER || 'cyberwing',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'cyberwing',
  port: 5432
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/db-check', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ database: 'connected', time: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ database: 'error', message: err.message });
  }
});

app.listen(5000, () => console.log('Backend running on port 5000'));
