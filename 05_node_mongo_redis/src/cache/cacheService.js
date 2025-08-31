import { redisClient } from '../config/redis.js';

export async function setCache(key, value, ttl = 3600) {
  try {
    await redisClient.set(key, JSON.stringify(value), {
      expiration: { type: 'EX', value: ttl },
    });
  } catch (error) {
    console.error('Redis SET error:', error);
  }
}

export async function getCache(key) {
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Redis GET error:', error);
    return null;
  }
}
