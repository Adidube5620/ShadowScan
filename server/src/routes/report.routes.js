const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');

// @route   POST /api/reports/generate
// @desc    Generate an AI scouting report for a team
router.post('/generate', reportController.generateTeamReport);
router.get('/counter-strat/:teamName', reportController.getCounterStrat);
router.get('/:teamId', reportController.getReport);

module.exports = router;
