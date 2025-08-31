import { createClient } from 'redis';

// const redisURL = 'redis://localhost:6379';
const redisURL = `redis://${process.env.REDIS_HOSTNAME}:6379`;
console.log('Redis connection string:', redisURL);

const redisClient = createClient({
  url: redisURL,
});

redisClient.on('error', (error) => {
  console.error('Error connecting to Redis:', error.message);
});

await redisClient.connect();
console.log('Successfully connected to Redis...');

export { redisClient };
