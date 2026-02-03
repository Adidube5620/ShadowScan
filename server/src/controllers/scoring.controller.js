const scoringService = require('../services/scoring.service');
const demoService = require('../services/demo.service');

exports.getTopInsights = async (req, res) => {
    try {
        const { teamName } = req.query;

        // 0. Check Demo Cache
        let demoInsights = demoService.getDemoInsights(teamName);
        if (!demoInsights) {
            if (teamName?.toLowerCase().includes('liquid')) demoInsights = demoService.getDemoInsights('liq-001');
            if (teamName?.toLowerCase().includes('fnatic')) demoInsights = demoService.getDemoInsights('fnc-001');
            if (teamName?.toLowerCase().includes('sentinels')) demoInsights = demoService.getDemoInsights('sen-001');
        }

        if (demoInsights) {
            return res.status(200).json({
                success: true,
                team: teamName || "Global",
                data: demoInsights
            });
        }

        // Mock Insights Input (In production, these come from DB or AnalysisService)
        const rawInsights = [
            {
                text: "A-Site Execute preference is extremely high (70%)",
                type: 'strategy',
                frequency: 0.9,
                winImpact: 0.8,
                timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                text: "Losing pistol rounds leads to 80% map loss",
                type: 'tendency',
                frequency: 1.0,
                winImpact: 0.95,
                timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                text: "Enemy controller tends to lurk mid-round on Split",
                type: 'player',
                frequency: 0.6,
                winImpact: 0.4,
                timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                text: "Aggressive push on Round 3 (Eco) detected",
                type: 'round-specific',
                frequency: 0.4,
                winImpact: 0.7,
                timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                text: "Early rotate on contact often leaves B open",
                type: 'strategy',
                frequency: 0.85,
                winImpact: 0.6,
                timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
            },
            {
                text: "Vulnerable to 'contact' fakes on A-Main",
                type: 'counter-play',
                frequency: 0.5,
                winImpact: 0.85,
                timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
            }
        ];

        const topInsights = scoringService.scoreInsights(rawInsights, 5);

        res.status(200).json({
            success: true,
            team: teamName || "Global",
            data: topInsights
        });
    } catch (error) {
        console.error('[ScoringController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to score insights'
        });
    }
};
