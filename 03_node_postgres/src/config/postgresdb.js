import { sequelize } from './sequelize.js';

export async function connectToPostgresAndSyncDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Successfully connected to PostgresDB...');

    // await sequelize.sync({ force: true });
    await sequelize.sync({ alter: true });
    console.log('All models were synchronized successfully.');
  } catch (error) {
    console.error('Error connecting to PostgresDB:', error.message);
    process.exit(1);
  }
}
