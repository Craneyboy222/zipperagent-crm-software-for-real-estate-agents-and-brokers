import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findAllNewsletters() {
    try {
      const res = await this.pool.query('SELECT * FROM Newsletters');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving newsletters:', error);
      throw error;
    }
  }

  async createNewsletter(title: string, content: string, sentDate: Date, userId: number) {
    try {
      const res = await this.pool.query(
        'INSERT INTO Newsletters (title, content, sent_date, user_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [title, content, sentDate, userId]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating newsletter:', error);
      throw error;
    }
  }

  // Additional methods for newsletter management
}

export { ReviewRepository };