const { Sequelize } = require("sequelize");

// Railway provides MYSQL_URL automatically when MySQL plugin is attached.
// Locally we fall back to individual DB_* environment variables.
const sequelize = process.env.MYSQL_URL
  ? new Sequelize(process.env.MYSQL_URL, {
      dialect: "mysql",
      logging: false,
      dialectOptions: {
        ssl: false,
      },
      pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
    })
  : new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST || "localhost",
        port: process.env.DB_PORT || 3306,
        dialect: "mysql",
        logging: false,
        pool: { max: 10, min: 0, acquire: 30000, idle: 10000 },
      }
    );

// Test the connection and sync all models (creates tables if they don't exist)
async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to MySQL Database successfully.");

    // This creates all tables defined by sequelize.define() if they don't exist
    // Similar to how Mongoose auto-creates collections
    await sequelize.sync();
    console.log("✅ All models synced (tables created if not existing).");
  } catch (err) {
    console.error("❌ Unable to connect to MySQL:", err.message);
    throw err;
  }
}

module.exports = { sequelize, connectDB };