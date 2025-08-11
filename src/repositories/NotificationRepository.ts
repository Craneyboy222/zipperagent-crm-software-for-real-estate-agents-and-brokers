import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findAllDemos() {
    try {
      const res = await this.pool.query('SELECT * FROM Demos');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving demos:', error);
      throw error;
    }
  }

  async createDemo(userId: number, demoDate: Date, status: string) {
    try {
      const res = await this.pool.query(
        'INSERT INTO Demos (user_id, demo_date, status) VALUES ($1, $2, $3) RETURNING *',
        [userId, demoDate, status]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating demo:', error);
      throw error;
    }
  }

  // Additional methods for demo management
}

export { NotificationRepository };