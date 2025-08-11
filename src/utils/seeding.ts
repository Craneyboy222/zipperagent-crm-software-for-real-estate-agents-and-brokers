import { query } from './database';

export const seedDatabase = async () => {
  try {
    await query(`INSERT INTO users (name, email, password, role) VALUES
      ('Admin User', 'admin@example.com', 'hashedpassword', 'admin'),
      ('Demo User', 'demo@example.com', 'hashedpassword', 'user')
      ON CONFLICT DO NOTHING`);
    // Add more seeding data here
  } catch (err) {
    console.error('Seeding failed', err);
    throw err;
  }
};