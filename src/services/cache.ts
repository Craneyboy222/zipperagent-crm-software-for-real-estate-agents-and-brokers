import Redis from 'ioredis';

const redis = new Redis();

export const cacheData = async (key: string, data: any, ttl: number) => {
  await redis.set(key, JSON.stringify(data), 'EX', ttl);
};

export const getCachedData = async (key: string) => {
  const data = await redis.get(key);
  return data ? JSON.parse(data) : null;
};

export default redis;