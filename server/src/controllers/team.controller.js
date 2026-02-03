const teamService = require('../services/team.service');
const demoService = require('../services/demo.service');

exports.getTeams = async (req, res) => {
    try {
        const dbTeams = await teamService.getAllTeams();
        const demoTeams = demoService.getAllDemoTeams();

        // Simple merge: duplicate IDs will appear if not handled, but demo IDs are specific 'liq-001'
        // In a real scenario we might de-dupe by ID.
        // For now, let's just combine them.

        // Filter out dbTeams that might have same ID as demoTeams to avoid duplicates
        const demoIds = new Set(demoTeams.map(t => t.id));
        const uniqueDbTeams = dbTeams.filter(t => !demoIds.has(t.id));

        const allTeams = [...demoTeams, ...uniqueDbTeams];

        res.status(200).json({
            success: true,
            data: allTeams
        });
    } catch (error) {
        console.error('[TeamController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch teams'
        });
    }
};

exports.getTeamDetails = async (req, res) => {
    try {
        const { teamId } = req.params;
        const team = await teamService.getTeamById(teamId);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: 'Team not found'
            });
        }

        res.status(200).json({
            success: true,
            data: team
        });
    } catch (error) {
        console.error('[TeamController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch team details'
        });
    }
};

exports.createTeam = async (req, res) => {
    try {
        const { name, tag, region, game } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Team name is required'
            });
        }

        const newTeam = await teamService.createTeam({ name, tag, region, game });

        res.status(201).json({
            success: true,
            data: newTeam
        });
    } catch (error) {
        console.error('[TeamController] Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create team'
        });
    }
};
