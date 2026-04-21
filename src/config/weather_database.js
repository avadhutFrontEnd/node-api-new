const mysql = require("mysql2");

const pool = mysql.createPool({
  host: process.env.WEATHER_DB_HOST,
  user: process.env.WEATHER_DB_USER,
  password: process.env.WEATHER_DB_PASSWORD,
  database: process.env.WEATHER_DB_NAME,
  port: process.env.WEATHER_DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const promisePool = pool.promise();

// Test connection
promisePool
  .query("SELECT 1")
  .then(() => console.log("Database connected successfully"))
  .catch(() => console.error("Database connection failed:", err));

  module.exports = promisePool;

  