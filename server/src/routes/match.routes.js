const express = require('express');
const router = express.Router();
const matchController = require('../controllers/match.controller');

// @route   GET /api/matches/test
// @desc    Get mock test match
router.get('/test', matchController.getTestMatch);

// @route   GET /api/matches/:teamId
// @desc    Get match history for a team
router.get('/:teamId', matchController.getMatchesByTeam);

module.exports = router;
