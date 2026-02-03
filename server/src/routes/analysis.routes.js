const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysis.controller');

// @route   GET /api/analysis/:teamName
// @desc    Get tactical pattern analysis for a team
router.get('/:teamName', analysisController.getTeamAnalysis);
router.post('/opponent', analysisController.runAnalysis);

module.exports = router;
