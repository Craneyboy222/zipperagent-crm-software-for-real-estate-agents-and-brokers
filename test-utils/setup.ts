import { initializeDatabase, closeDatabase } from './helpers';

beforeAll(async () => {
  await initializeDatabase();
});

afterAll(async () => {
  await closeDatabase();
});