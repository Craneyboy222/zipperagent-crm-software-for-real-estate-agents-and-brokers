import { pool } from '../src/db';

export async function createTestUser() {
  const client = await pool.connect();
  try {
    const res = await client.query(
      "INSERT INTO Users (name, email, password, role) VALUES ('Test User', 'test@example.com', 'password', 'user') RETURNING *"
    );
    return res.rows[0];
  } finally {
    client.release();
  }
}

// Additional fixtures
