const express = require('express');
const router = express.Router();
const esportsController = require('../controllers/esportsController');

router.get('/matches', esportsController.getMatches);
router.get('/matches/:id', esportsController.getMatchDetails);
router.get('/players/:id', esportsController.getPlayerStats);

module.exports = router;
