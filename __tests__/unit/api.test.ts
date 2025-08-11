import request from 'supertest';
import app from '../app';

describe('API Unit Tests', () => {
  it('should fetch properties', async () => {
    const response = await request(app).get('/api/properties');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('should create a new property', async () => {
    const newProperty = { address: '123 Main St', price: 250000, realtor_id: 1, status: 'available' };
    const response = await request(app).post('/api/properties').send(newProperty);
    expect(response.status).toBe(201);
  });
});