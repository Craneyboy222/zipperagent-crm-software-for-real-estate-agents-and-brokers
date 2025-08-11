import { query } from './database';

export const runMigrations = async () => {
  try {
    await query(`CREATE TABLE IF NOT EXISTS migrations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      run_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`);
    // Add more migrations here
  } catch (err) {
    console.error('Migration failed', err);
    throw err;
  }
};