import { pool } from '../src/db';

export async function initializeDatabase() {
  // Code to initialize database connections
}

export async function closeDatabase() {
  await pool.end();
}

export async function queryDatabase(query: string) {
  const client = await pool.connect();
  try {
    const res = await client.query(query);
    return res.rows;
  } finally {
    client.release();
  }
}