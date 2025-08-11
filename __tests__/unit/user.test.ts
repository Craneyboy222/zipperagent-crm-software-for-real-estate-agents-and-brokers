import { getUserById, updateUser } from '../services/userService';
import { mockRequest, mockResponse } from 'jest-mock-express';

describe('User Service Unit Tests', () => {
  it('should retrieve a user by ID', async () => {
    const req = mockRequest({ params: { id: 1 } });
    const res = mockResponse();
    await getUserById(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ id: 1 }));
  });

  it('should update a user', async () => {
    const req = mockRequest({ params: { id: 1 }, body: { name: 'Updated Name' } });
    const res = mockResponse();
    await updateUser(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});