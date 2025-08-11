import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async findAll() {
    try {
      const res = await this.pool.query('SELECT * FROM Properties');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving properties:', error);
      throw error;
    }
  }

  async createProperty(address: string, price: number, realtorId: number, status: string) {
    try {
      const res = await this.pool.query(
        'INSERT INTO Properties (address, price, realtor_id, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [address, price, realtorId, status]
      );
      return res.rows[0];
    } catch (error) {
      console.error('Error creating property:', error);
      throw error;
    }
  }

  // Additional methods for property management
}

export { ProductRepository };