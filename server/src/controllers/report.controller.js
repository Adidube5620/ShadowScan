const reportService = require('../services/report.service');
const scoringService = require('../services/scoring.service');
const matchService = require('../services/match.service');
const demoService = require('../services/demo.service');

exports.generateTeamReport = async (req, res) => {
    try {
        const { teamName } = req.body;

        if (!teamName) {
            return res.status(400).json({
                success: false,
                message: 'Team name is required'
            });
        }

        // 0. Check Demo Cache
        let demoReport = demoService.getDemoReport(teamName);
        if (!demoReport) {
            if (teamName?.toLowerCase().includes('liquid')) demoReport = demoService.getDemoReport('liq-001');
            if (teamName?.toLowerCase().includes('fnatic')) demoReport = demoService.getDemoReport('fnc-001');
            if (teamName?.toLowerCase().includes('sentinels')) demoReport = demoService.getDemoReport('sen-001');
        }

        if (demoReport) {
            return res.status(200).json({
                success: true,
                team: teamName,
                report: demoReport.report
            });
        }

        // 1. Fetch data for analysis (In production, this would be more complex)
        const matchData = await matchService.getLatestMatch(teamName);

        let report;

        // 2. Check if we have pre-calculated insights from our file (Full Accuracy Path)
        if (matchData.source === 'file' && matchData.insights) {
            // Use the insights directly from the file
            const fileInsights = matchData.insights.map(i => ({
                text: i.description,
                type: i.type,
                score: i.impact === 'HIGH' ? 9 : i.impact === 'MEDIUM' ? 7 : 5
            }));

            report = await reportService.generateReport(teamName, matchData.matchHistory?.length || 10, fileInsights);
        } else {
            // 3. Fallback / Default Path: Simulate or use scoring service
            // Simulated insights for the report
            const rawInsights = [
                { text: "High A-Site execute preference", frequency: 0.9, winImpact: 0.85, timestamp: new Date().toISOString() },
                { text: "Elite pistol round win rate (80%)", frequency: 1.0, winImpact: 0.9, timestamp: new Date().toISOString() },
                { text: "Slow mid-round rotations", frequency: 0.7, winImpact: 0.6, timestamp: new Date().toISOString() }
            ];
            const topInsights = scoringService.scoreInsights(rawInsights, 3);
            report = await reportService.generateReport(teamName, 10, topInsights);
        }

        res.status(200).json({
            success: true,
            team: teamName,
            report: report
        });
    } catch (error) {
        console.error('[ReportController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to generate AI report'
        });
    }
};

exports.getReport = async (req, res) => {
    try {
        const { teamId } = req.params;

        // 0. Check Demo Cache
        const demoReport = demoService.getDemoReport(teamId);
        if (demoReport) {
            return res.status(200).json({
                success: true,
                data: {
                    teamId,
                    report: demoReport.report,
                    generatedAt: new Date().toISOString()
                }
            });
        }

        // Mock fetch from DB
        const report = `### Tactical Briefing: Team ${teamId}\n* Patterns remain consistent...`;

        res.status(200).json({
            success: true,
            data: {
                teamId,
                report,
                generatedAt: new Date().toISOString()
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getCounterStrat = async (req, res) => {
    try {
        const { teamName } = req.params;
        const { mapName } = req.query;

        if (!teamName) {
            return res.status(400).json({ success: false, message: 'teamName is required' });
        }

        const counterStrat = await reportService.generateCounterStrat(teamName, mapName);

        res.status(200).json({
            success: true,
            data: counterStrat
        });
    } catch (error) {
        console.error('[ReportController] Counter-Strat Error:', error);
        res.status(500).json({ success: false, message: 'Failed to generate tactical counter-strat' });
    }
};

module.exports = exports;
