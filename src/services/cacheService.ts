import Redis from 'ioredis';
import { logger } from '../utils/logger';

class CacheService {
  private client: Redis.Redis;

  constructor() {
    this.client = new Redis();
  }

  async set(key: string, value: string, ttl?: number) {
    try {
      await this.client.set(key, value, 'EX', ttl || 3600);
    } catch (error) {
      logger.error('Error setting cache', error);
    }
  }

  async get(key: string) {
    try {
      return await this.client.get(key);
    } catch (error) {
      logger.error('Error getting cache', error);
    }
  }
}

export const cacheService = new CacheService();