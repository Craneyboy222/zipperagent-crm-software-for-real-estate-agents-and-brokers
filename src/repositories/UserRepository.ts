import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findById(userId: number) {
    try {
      const res = await this.pool.query('SELECT * FROM Users WHERE id = $1', [userId]);
      return res.rows[0];
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw error;
    }
  }

  async createUser(name: string, email: string, password: string, role: string) {
    try {
      const res = await this.pool.query(
        'INSERT INTO Users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, email, password, role]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  // Additional methods for user management
}

export { UserRepository };