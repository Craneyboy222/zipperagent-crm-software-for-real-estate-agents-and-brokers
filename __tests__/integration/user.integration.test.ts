import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  it('should get a user by ID', async () => {
    const response = await request(app).get('/api/users/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 1);
  });

  it('should update a user', async () => {
    const response = await request(app).put('/api/users/1').send({ name: 'Updated Name' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('name', 'Updated Name');
  });
});