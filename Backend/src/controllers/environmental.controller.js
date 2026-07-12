const EnvironmentalGoal = require("../models/env_goal.model");

exports.getGoals = async (req, res) => {
  try {
    const goals = await EnvironmentalGoal.findAll({ order: [["createdAt", "DESC"]] });
    res.json(goals);
  } catch (error) {
    console.error("Error fetching environmental goals:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.createGoal = async (req, res) => {
  try {
    const { name, scope, dept, target, current, progress, deadline, status } = req.body;
    const newGoal = await EnvironmentalGoal.create({
      name,
      scope: scope || "Scope 1 - Direct",
      dept,
      target,
      current,
      progress: progress || 0,
      deadline,
      status: status || "blue",
    });
    res.status(201).json(newGoal);
  } catch (error) {
    console.error("Error creating environmental goal:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.deleteGoal = async (req, res) => {
  try {
    const { id } = req.params;
    await EnvironmentalGoal.destroy({ where: { id } });
    res.json({ message: "Goal deleted successfully" });
  } catch (error) {
    console.error("Error deleting environmental goal:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
