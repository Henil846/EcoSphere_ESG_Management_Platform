require("dotenv").config();

const app = require("./src/app");
const { connectDB } = require("./src/db/db");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect to MySQL and sync all models (creates tables)
    await connectDB();

    // Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

startServer();
