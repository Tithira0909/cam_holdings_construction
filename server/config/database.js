const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const dialect = process.env.DB_DIALECT || 'sqlite';
const storage = process.env.DB_STORAGE || path.join(__dirname, '../database.sqlite');

let sequelize;

if (dialect === 'sqlite') {
  console.log('Using SQLite database at:', storage);
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: storage,
    logging: false
  });
} else {
  console.log('Using MySQL database');
  sequelize = new Sequelize(
    process.env.DB_NAME || 'cam_holdings',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
      host: process.env.DB_HOST || 'localhost',
      dialect: 'mysql',
      logging: false
    }
  );
}

module.exports = sequelize;
