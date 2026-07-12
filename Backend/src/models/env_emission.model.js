const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const EmissionLog = sequelize.define("EmissionLog", {
  source: { type: DataTypes.STRING, allowNull: false },
  amount: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName: "emission_logs",
  timestamps: true,
});

module.exports = EmissionLog;
