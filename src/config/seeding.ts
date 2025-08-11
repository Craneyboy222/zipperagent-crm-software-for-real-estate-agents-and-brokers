import { pool } from './database';

export const seedDatabase = async () => {
  try {
    await pool.query('INSERT INTO Users (name, email, password, role) VALUES ($1, $2, $3, $4)', ['Admin', 'admin@example.com', 'securepassword', 'admin']);
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database', error);
  }
};