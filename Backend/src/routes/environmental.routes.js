const express = require("express");
const router = express.Router();
const environmentalController = require("../controllers/environmental.controller");

router.get("/goals", environmentalController.getGoals);
router.post("/goals", environmentalController.createGoal);
router.delete("/goals/:id", environmentalController.deleteGoal);

module.exports = router;
