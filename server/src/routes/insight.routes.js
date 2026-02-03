const express = require('express');
const router = express.Router();
const scoringController = require('../controllers/scoring.controller');

// @route   GET /api/insights/top
// @desc    Get top 5 actionable insights for a team
router.get('/top', scoringController.getTopInsights);

module.exports = router;
