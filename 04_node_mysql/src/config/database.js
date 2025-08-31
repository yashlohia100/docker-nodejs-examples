import { sequelize } from './sequelize.js';

export async function connectAndSyncDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Successfully connected to database...');

    // await sequelize.sync({ force: true });
    await sequelize.sync({ alter: true });
    console.log('All models were synchronized successfully.');
  } catch (error) {
    console.error('Error connecting to database:', error.message);
    process.exit(1);
  }
}
