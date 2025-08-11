import { Pool } from 'pg';
import { Logger } from '../lib/logger';

export class DatabaseService {
  private pool: Pool;
  private logger: Logger;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    });
    this.logger = new Logger();
  }

  public async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      this.logger.error('Database query error', err);
      throw err;
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
    this.logger.info('Database connection closed');
  }
}