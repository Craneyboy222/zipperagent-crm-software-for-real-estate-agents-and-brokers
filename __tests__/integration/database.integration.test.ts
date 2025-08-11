import request from 'supertest';
import app from '../src/app';
import { pool } from '../src/db';

describe('Database Integration Tests', () => {
  afterAll(() => {
    pool.end();
  });

  test('Should fetch all properties', async () => {
    const response = await request(app).get('/api/properties');
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  // Additional integration tests for other endpoints
});