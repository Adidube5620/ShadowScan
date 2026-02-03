const matchService = require('../services/match.service');

exports.getTestMatch = async (req, res) => {
    try {
        const data = await matchService.getLatestMatch("Team Liquid");

        res.status(200).json({
            success: true,
            data: data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to fetch test match'
        });
    }
};

exports.getMatchesByTeam = async (req, res) => {
    try {
        const { teamId } = req.params;
        const { limit = 5 } = req.query;
        const matches = await matchService.getMatchesForTeam(teamId, limit);

        res.status(200).json({
            success: true,
            data: matches
        });
    } catch (error) {
        console.error('[MatchController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch match history'
        });
    }
};
