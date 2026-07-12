const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/db");

const EnvironmentalGoal = sequelize.define("EnvironmentalGoal", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  scope: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dept: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  target: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  current: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  progress: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  deadline: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: "blue",
  },
}, {
  tableName: "environmental_goals",
  timestamps: true,
});

module.exports = EnvironmentalGoal;
