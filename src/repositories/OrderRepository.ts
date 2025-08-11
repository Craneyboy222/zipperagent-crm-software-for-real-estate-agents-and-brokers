import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findLeadsByStatus(status: string) {
    try {
      const res = await this.pool.query('SELECT * FROM Leads WHERE status = $1', [status]);
      return res.rows;
    } catch (error) {
      console.error('Error finding leads by status:', error);
      throw error;
    }
  }

  async createLead(name: string, contactInfo: string, propertyId: number, status: string) {
    try {
      const res = await this.pool.query(
        'INSERT INTO Leads (name, contact_info, property_id, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, contactInfo, propertyId, status]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating lead:', error);
      throw error;
    }
  }

  // Additional methods for lead management
}

export { OrderRepository };