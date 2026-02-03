const ingestionService = require('../services/ingestion.service');

exports.ingestMatchData = async (req, res) => {
    try {
        const rawData = req.body;

        if (!rawData || !rawData.teamA || !rawData.teamB) {
            return res.status(400).json({
                success: false,
                message: 'Invalid match data payload'
            });
        }

        const result = await ingestionService.ingestMatch(rawData);

        res.status(200).json({
            success: true,
            message: 'Match data ingested and normalized successfully',
            output: result
        });
    } catch (error) {
        console.error('[IngestionController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to ingest match data',
            error: error.message
        });
    }
};
