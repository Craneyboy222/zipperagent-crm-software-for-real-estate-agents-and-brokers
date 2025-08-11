import { queryDatabase } from '../src/db';
import { expect } from '@jest/globals';

describe('Database Unit Tests', () => {
  test('User table schema should be valid', async () => {
    const result = await queryDatabase("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'Users'");
    expect(result).toEqual([
      { column_name: 'id', data_type: 'integer' },
      { column_name: 'name', data_type: 'text' },
      { column_name: 'email', data_type: 'text' },
      { column_name: 'password', data_type: 'text' },
      { column_name: 'role', data_type: 'text' }
    ]);
  });

  // Additional tests for other tables
});