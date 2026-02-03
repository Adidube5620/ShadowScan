const express = require('express');
const router = express.Router();
const teamController = require('../controllers/team.controller');

// @route   GET /api/teams
// @desc    Get all tracked teams
router.get('/', teamController.getTeams);

// @route   GET /api/teams/:teamId
// @desc    Get details for a specific team
router.get('/:teamId', teamController.getTeamDetails);

// @route   POST /api/teams
// @desc    Register a new team
router.post('/', teamController.createTeam);

module.exports = router;
