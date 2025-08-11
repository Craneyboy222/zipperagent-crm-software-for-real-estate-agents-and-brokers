import { Pool } from 'pg';

class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  // Basic utilities for transaction management, error handling, etc.
  async beginTransaction() {
    try {
      await this.pool.query('BEGIN');
    } catch (error) {
      console.error('Error beginning transaction:', error);
      throw error;
    }
  }

  async commitTransaction() {
    try {
      await this.pool.query('COMMIT');
    } catch (error) {
      console.error('Error committing transaction:', error);
      throw error;
    }
  }

  async rollbackTransaction() {
    try {
      await this.pool.query('ROLLBACK');
    } catch (error) {
      console.error('Error rolling back transaction:', error);
      throw error;
    }
  }
}

export { BaseRepository };