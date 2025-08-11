import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findByUserId(userId: number) {
    try {
      const res = await this.pool.query('SELECT * FROM IDXSettings WHERE user_id = $1', [userId]);
      return res.rows;
    } catch (error) {
      console.error('Error retrieving IDX settings:', error);
      throw error;
    }
  }

  async updateIDXSettings(userId: number, apiKey: string, preferences: string) {
    try {
      const res = await this.pool.query(
        'UPDATE IDXSettings SET api_key = $1, preferences = $2 WHERE user_id = $3 RETURNING *',
        [apiKey, preferences, userId]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error updating IDX settings:', error);
      throw error;
    }
  }

  // Additional methods for IDX settings management
}

export { AuditLogRepository };