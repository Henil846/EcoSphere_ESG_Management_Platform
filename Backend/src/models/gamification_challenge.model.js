const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const GamificationChallenge = sequelize.define("GamificationChallenge", {
  title: { type: DataTypes.STRING, allowNull: false },
  xp: { type: DataTypes.INTEGER, defaultValue: 100 },
  difficulty: { type: DataTypes.STRING, defaultValue: "MEDIUM" },
  deadline: { type: DataTypes.STRING, defaultValue: "12/31" },
  status: { type: DataTypes.STRING, defaultValue: "ACTIVE" },
}, {
  tableName: "gamification_challenges",
  timestamps: true,
});

module.exports = GamificationChallenge;
