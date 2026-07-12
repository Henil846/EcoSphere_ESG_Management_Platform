require("dotenv").config();
const { connectDB } = require("./src/db/db");

const EnvironmentalGoal = require("./src/models/env_goal.model");
const CsrActivity = require("./src/models/social_csr.model");
const GamificationChallenge = require("./src/models/gamification_challenge.model");
const GovernanceAudit = require("./src/models/governance_audit.model");

async function seedDatabase() {
  try {
    await connectDB();
    console.log("Seeding database with test data...");

    // 1. Environmental Goals
    await EnvironmentalGoal.bulkCreate([
      { name: "Reduce Fleet Emissions", scope: "Scope 1 - Direct", dept: "Logistics", target: "500 t", current: "390 t", progress: 78, deadline: "2026-12-31", status: "blue" },
      { name: "Cut Packaging Waste", scope: "Scope 3 - Supply Chain", dept: "Manufacturing", target: "120 t", current: "98 t", progress: 82, deadline: "2026-09-30", status: "gray" },
      { name: "Office Energy Cut", scope: "Scope 2 - Indirect", dept: "Corporate", target: "80 t", current: "80 t", progress: 100, deadline: "2026-06-30", status: "black" }
    ]);

    // 2. Social CSR Activities
    await CsrActivity.bulkCreate([
      { title: "Tree Plantation Drive", joined: 45, status: "OPEN" },
      { title: "Local Beach Cleanup", joined: 112, status: "EVIDENCE REQUIRED" },
      { title: "Blood Donation Camp", joined: 34, status: "OPEN" },
      { title: "ESG Workshop Series", joined: 89, status: "CLOSED" }
    ]);

    // 3. Gamification Challenges
    await GamificationChallenge.bulkCreate([
      { title: "Sustainability Sprint", xp: 200, difficulty: "HARD", deadline: "07/20", status: "ACTIVE" },
      { title: "Recycle Challenge", xp: 80, difficulty: "EASY", deadline: "07/15", status: "ACTIVE" },
      { title: "Commute Green Week", xp: 120, difficulty: "MEDIUM", deadline: "07/25", status: "DRAFT" }
    ]);

    // 4. Governance Audits
    await GovernanceAudit.bulkCreate([
      { title: "Q2 Waste Audit", dept: "Manufacturing", date: "2026-06-12", findings: 3, status: "COMPLETED" },
      { title: "Vendor Compliance Check", dept: "Procurement", date: "2026-07-01", findings: 1, status: "UNDER REVIEW" },
      { title: "Annual IT Security Audit", dept: "IT & Corporate", date: "2026-08-15", findings: 0, status: "PENDING" }
    ]);

    console.log("✅ Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  }
}

seedDatabase();
