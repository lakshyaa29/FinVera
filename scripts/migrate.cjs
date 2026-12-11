'use strict';

const fs = require('node:fs');
const path = require('node:path');
require('@next/env').loadEnvConfig(path.resolve(__dirname, '..'));
const { Pool } = require('pg');

async function main() {
  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connectionString) throw new Error('DATABASE_URL is required.');
  const url = new URL(connectionString);
  if (url.searchParams.get('sslmode') === 'require') url.searchParams.set('sslmode', 'verify-full');
  const pool = new Pool({ connectionString: url.toString(), max: 1, connectionTimeoutMillis: 15000 });
  try {
    await pool.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
    await pool.query(fs.readFileSync(path.join(__dirname, '..', 'migrations', '003-review-iii-assessments.sql'), 'utf8'));
    console.log('FinVera database schema is ready.');
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error('Database setup failed:', error.code || error.name);
  process.exitCode = 1;
});
