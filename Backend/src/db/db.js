const { Sequelize } = require("sequelize");

// Create Sequelize instance — this is like mongoose.connect() but for MySQL
const sequelize = new Sequelize(
  process.env.DB_NAME,     // database name
  process.env.DB_USER,     // username
  process.env.DB_PASSWORD, // password
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    dialect: "mysql",
    logging: false, // set to console.log to see SQL queries
    pool: {
      max: 10,       // max number of connections in pool
      min: 0,        // min number of connections in pool
      acquire: 30000, // max time (ms) to get a connection before throwing error
      idle: 10000,    // max time (ms) a connection can be idle before being released
    },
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