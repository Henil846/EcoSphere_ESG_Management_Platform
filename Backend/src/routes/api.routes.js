const express = require("express");
const router = express.Router();
const CsrActivity = require("../models/social_csr.model");
const GamificationChallenge = require("../models/gamification_challenge.model");
const GovernanceAudit = require("../models/governance_audit.model");
const EmissionLog = require("../models/env_emission.model");

// Generic GET and POST handlers
const getHandler = (Model) => async (req, res) => {
  try {
    const data = await Model.findAll({ order: [["createdAt", "DESC"]] });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const postHandler = (Model) => async (req, res) => {
  try {
    const data = await Model.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Social Routes
router.get("/social/activities", getHandler(CsrActivity));
router.post("/social/activities", postHandler(CsrActivity));

// Gamification Routes
router.get("/gamification/challenges", getHandler(GamificationChallenge));
router.post("/gamification/challenges", postHandler(GamificationChallenge));

// Governance Routes
router.get("/governance/audits", getHandler(GovernanceAudit));
router.post("/governance/audits", postHandler(GovernanceAudit));

// Emission Routes
router.get("/environmental/emissions", getHandler(EmissionLog));
router.post("/environmental/emissions", postHandler(EmissionLog));

module.exports = router;
