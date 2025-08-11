import { Client } from 'pg';
import path from 'path';
import { migrate } from 'postgres-migrations';
import { DATABASE_URL } from './env';

export const runMigrations = async () => {
  const client = new Client({ connectionString: DATABASE_URL });
  await client.connect();
  try {
    await migrate({ client }, path.resolve(__dirname, '../migrations'));
    console.log('Migrations ran successfully');
  } catch (error) {
    console.error('Error running migrations', error);
  } finally {
    await client.end();
  }
};