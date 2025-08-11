import { authenticateUser, registerUser } from '../services/authService';
import { mockRequest, mockResponse } from 'jest-mock-express';

describe('Authentication Service Unit Tests', () => {
  it('should authenticate a user with valid credentials', async () => {
    const req = mockRequest({ body: { email: 'test@example.com', password: 'password123' } });
    const res = mockResponse();
    await authenticateUser(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('should not authenticate a user with invalid credentials', async () => {
    const req = mockRequest({ body: { email: 'test@example.com', password: 'wrongpass' } });
    const res = mockResponse();
    await authenticateUser(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it('should register a new user', async () => {
    const req = mockRequest({ body: { name: 'Test User', email: 'newuser@example.com', password: 'password123' } });
    const res = mockResponse();
    await registerUser(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
  });
});