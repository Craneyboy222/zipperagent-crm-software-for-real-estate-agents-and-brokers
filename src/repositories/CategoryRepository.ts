import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findAllCampaigns() {
    try {
      const res = await this.pool.query('SELECT * FROM Campaigns');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving campaigns:', error);
      throw error;
    }
  }

  async createCampaign(name: string, type: string, status: string, userId: number) {
    try {
      const res = await this.pool.query(
        'INSERT INTO Campaigns (name, type, status, user_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, type, status, userId]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating campaign:', error);
      throw error;
    }
  }

  // Additional methods for campaign management
}

export { CategoryRepository };