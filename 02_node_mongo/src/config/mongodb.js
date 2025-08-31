import { connect } from 'mongoose';

export async function connectToMongoDB() {
  try {
    // node server running locally, mongodb running locally
    // await connect('mongodb://127.0.0.1:27017/usersdb');

    // node server running locally, mongodb in container
    // await connect('mongodb://127.0.0.1:27019/usersdb');

    // node server running in container, mongodb running locally
    // await connect('mongodb://host.docker.internal:27017/usersdb');

    // node server running in container, mongodb running in container (docker network)
    // await connect('mongodb://mongodb:27017/usersdb');

    // Using environment variable
    await connect(`mongodb://${process.env.MONGODB_HOST}:27017/usersdb`);

    console.log('Successfully connected to MongoDB...');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
}
