import { Sequelize } from 'sequelize';

// const sequelize = new Sequelize('mysql://root:yash1234@localhost:3306/usersdb');

const mysqlUsername = process.env.MYSQL_USERNAME;
const mysqlPassword = process.env.MYSQL_PASSWORD;
const mysqlHostname = process.env.MYSQL_HOSTNAME;
const databaseName = process.env.MYSQL_DATABASE_NAME;

const connectionURI = `mysql://${mysqlUsername}:${mysqlPassword}@${mysqlHostname}:3306/${databaseName}`;

const sequelize = new Sequelize(connectionURI, {
  retry: { max: 20 },
});

export { sequelize };
