const express = require('express');
const router = express.Router();
const ingestionController = require('../controllers/ingestion.controller');

// @route   POST /api/ingest
// @desc    Ingest raw GRID-like match data
router.post('/', ingestionController.ingestMatchData);

module.exports = router;
