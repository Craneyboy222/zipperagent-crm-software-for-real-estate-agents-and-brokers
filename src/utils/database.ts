import { Pool } from 'pg';
import winston from 'winston';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10)
});

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logfile.log' })
  ]
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logger.error('query error', { text, err });
    throw err;
  }
};

export const transaction = async (queries: { text: string, params?: any[] }[]) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const { text, params } of queries) {
      await client.query(text, params);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    logger.error('transaction error', { err });
    throw err;
  } finally {
    client.release();
  }
};