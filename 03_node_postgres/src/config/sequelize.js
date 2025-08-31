import { Sequelize } from 'sequelize';

// const sequelize = new Sequelize(
//   'postgres://postgres:postgrespassword@localhost:5432/usersdb'
// );

const postgresPassword = process.env.POSTGRES_PASSWORD;
const postgresHostname = process.env.POSTGRES_HOSTNAME;
const databaseName = process.env.POSTGRES_DATABASE_NAME;

const connectionURI = `postgres://postgres:${postgresPassword}@${postgresHostname}:5432/${databaseName}`;

const sequelize = new Sequelize(connectionURI, {
  // retry: { max: 10 },
});

export { sequelize };
