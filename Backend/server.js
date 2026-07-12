require("dotenv").config();

const app = require("./src/app");
const { connectDB } = require("./src/db/db");

// Require all models here before sync so Sequelize knows about them
require("./src/models/user.model");
require("./src/models/env_goal.model");
require("./src/models/social_csr.model");
require("./src/models/gamification_challenge.model");
require("./src/models/governance_audit.model");
require("./src/models/env_emission.model");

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
