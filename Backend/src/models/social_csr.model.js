const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const CsrActivity = sequelize.define("CsrActivity", {
  title: { type: DataTypes.STRING, allowNull: false },
  joined: { type: DataTypes.INTEGER, defaultValue: 0 },
  status: { type: DataTypes.STRING, defaultValue: "OPEN" },
}, {
  tableName: "csr_activities",
  timestamps: true,
});

module.exports = CsrActivity;
