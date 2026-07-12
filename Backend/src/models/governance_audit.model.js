const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const GovernanceAudit = sequelize.define("GovernanceAudit", {
  title: { type: DataTypes.STRING, allowNull: false },
  dept: { type: DataTypes.STRING, defaultValue: "General" },
  date: { type: DataTypes.STRING, defaultValue: "2024-01-01" },
  findings: { type: DataTypes.INTEGER, defaultValue: 0 },
  status: { type: DataTypes.STRING, defaultValue: "PENDING" },
}, {
  tableName: "governance_audits",
  timestamps: true,
});

module.exports = GovernanceAudit;
