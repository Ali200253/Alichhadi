require('dotenv').config();
const { Sequelize } = require('sequelize');
const path = require('path');

// Support SQLite for quick local development when DB_DIALECT=sqlite
const dialect = (process.env.DB_DIALECT || 'mysql').toLowerCase();

let sequelize;
if (dialect === 'sqlite') {
  const storagePath = process.env.SQLITE_FILE || path.join(__dirname, '..', 'data', 'dev.sqlite');
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: storagePath,
    logging: false,
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME || 'my_app_db',
    process.env.DB_USER || 'root',
    process.env.DB_PASS || '',
    {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
      dialect: 'mysql',
      logging: false,
    }
  );
}

module.exports = sequelize;
