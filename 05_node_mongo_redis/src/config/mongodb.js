import { connect } from 'mongoose';

export async function connectToMongoDB() {
  try {
    const user = process.env.MONGODB_USERNAME;
    const pass = process.env.MONGODB_PASSWORD;
    const host = process.env.MONGODB_HOSTNAME;
    const db = process.env.DATABASE_NAME;

    // const connectionURI = 'mongodb://127.0.0.1:27017/usersdb';
    const connectionURI = `mongodb://${user}:${pass}@${host}:27017/${db}?authSource=admin`;
    console.log('MongoDB connectionURI:', connectionURI);

    await connect(connectionURI);

    console.log('Successfully connected to MongoDB...');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
}
