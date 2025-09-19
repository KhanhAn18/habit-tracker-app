const { Sequelize } = require('sequelize');
const mongoose = require('mongoose');

// ---------- MySQL ----------
const sequelize = new Sequelize(
  process.env.SQL_DB,
  process.env.SQL_USER,
  process.env.SQL_PASS,
  {
    host: process.env.SQL_HOST,
    port: process.env.SQL_PORT || 3306,
    dialect: 'mysql',
    logging: false
  }
);

async function connectMySQL() {
  try {
    await sequelize.authenticate();
    console.log('✅ MySQL connected');
  } catch (err) {
    console.error('❌ MySQL connection error:', err.message);
    process.exit(1);
  }
}

// ---------- Mongo ----------
async function connectMongo() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
}

// ---------- Init cả 2 ----------
async function initDB() {
  await connectMySQL();
  await connectMongo();
}

module.exports = { sequelize, initDB };
