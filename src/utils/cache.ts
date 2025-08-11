import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 });

export function setCache(key: string, value: any) {
  try {
    cache.set(key, value);
    console.log(`Cache set for key: ${key}`);
  } catch (error) {
    console.error(`Failed to set cache for key: ${key}`, error);
  }
}

export function getCache(key: string) {
  try {
    const value = cache.get(key);
    if (value) {
      console.log(`Cache hit for key: ${key}`);
    } else {
      console.log(`Cache miss for key: ${key}`);
    }
    return value;
  } catch (error) {
    console.error(`Failed to get cache for key: ${key}`, error);
    return null;
  }
}

export function delCache(key: string) {
  try {
    cache.del(key);
    console.log(`Cache deleted for key: ${key}`);
  } catch (error) {
    console.error(`Failed to delete cache for key: ${key}`, error);
  }
}