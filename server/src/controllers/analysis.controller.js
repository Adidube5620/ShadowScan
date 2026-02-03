const analysisService = require('../services/analysis.service');
const matchService = require('../services/match.service');
const demoService = require('../services/demo.service');

exports.getTeamAnalysis = async (req, res) => {
    try {
        const { teamName } = req.params;
        const { mapName } = req.query;

        // 0. Check Demo Cache
        let demoAnalysis = demoService.getDemoAnalysis(teamName, mapName);

        if (!demoAnalysis) {
            // Try flexible matching if Name passed
            if (teamName.toLowerCase().includes('liquid')) demoAnalysis = demoService.getDemoAnalysis('liq-001', mapName);
            if (teamName.toLowerCase().includes('fnatic')) demoAnalysis = demoService.getDemoAnalysis('fnc-001', mapName);
            if (teamName.toLowerCase().includes('sentinels')) demoAnalysis = demoService.getDemoAnalysis('sen-001', mapName);
        }

        if (demoAnalysis) {
            return res.status(200).json({
                success: true,
                data: demoAnalysis
            });
        }

        // 1. Fetch recent matches for this team
        const mockMatch = await matchService.getLatestMatch(teamName);

        // 2. Run Analysis
        const analysis = analysisService.analyzeTeam([mockMatch], teamName, mapName);

        if (!analysis) {
            return res.status(404).json({
                success: false,
                message: `No analysis data available for ${teamName}`
            });
        }

        res.status(200).json({
            success: true,
            data: analysis
        });
    } catch (error) {
        console.error('[AnalysisController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during tactical analysis'
        });
    }
};

exports.runAnalysis = async (req, res) => {
    try {
        const { teamId, matchesCount = 10 } = req.body;

        if (!teamId) {
            return res.status(400).json({
                success: false,
                message: 'teamId is required'
            });
        }

        // Simulate async job
        res.status(202).json({
            success: true,
            message: `Tactical analysis triggered for team ${teamId}`,
            jobId: `job-${Math.floor(Math.random() * 10000)}`
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
