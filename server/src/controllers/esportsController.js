const { generateData } = require('../utils/dataGenerator');

let cachedData = null;

const getMatches = (req, res) => {
    try {
        if (!cachedData) {
            cachedData = generateData(10);

            // Inject Solaris Collective for Demo Purposes (Full Accuracy Flow)
            cachedData.unshift({
                id: 'VAL-2026-SOL',
                competition: 'Champions Tour 2026',
                format: 'BO3',
                status: 'FINISHED',
                score: { 'Solaris Collective': 2, 'Nebula Reapers': 1 },
                teams: {
                    teamA: {
                        id: 'sol-001',
                        name: 'Solaris Collective',
                        tag: 'SOL',
                        logo: 'https://placehold.co/64x64/FFD700/000000?text=SOL',
                        players: [
                            { id: 'p1', nickname: 'Volt', role: 'Duelist', stats: { rating: 1.45, adr: 165 } },
                            { id: 'p2', nickname: 'Sypha', role: 'Initiator', stats: { rating: 1.12, adr: 130 } },
                            { id: 'p3', nickname: 'Rift', role: 'Controller', stats: { rating: 1.05, adr: 115 } },
                            { id: 'p4', nickname: 'Aegis', role: 'Sentinel', stats: { rating: 0.98, adr: 105 } },
                            { id: 'p5', nickname: 'Pulse', role: 'Initiator', stats: { rating: 1.15, adr: 125 } }
                        ]
                    },
                    teamB: {
                        id: 'neb-001',
                        name: 'Nebula Reapers',
                        tag: 'NEB',
                        logo: 'https://placehold.co/64x64/000000/FFFFFF?text=NEB',
                        players: [
                            { id: 'e1', nickname: 'Shadow', role: 'Duelist', stats: { rating: 1.10, adr: 140 } },
                            { id: 'e2', nickname: 'Echo', role: 'Initiator', stats: { rating: 0.95, adr: 120 } },
                            { id: 'e3', nickname: 'Mist', role: 'Controller', stats: { rating: 0.90, adr: 110 } },
                            { id: 'e4', nickname: 'Wall', role: 'Sentinel', stats: { rating: 0.85, adr: 100 } },
                            { id: 'e5', nickname: 'Flash', role: 'Initiator', stats: { rating: 1.05, adr: 125 } }
                        ]
                    }
                },
                matches: [
                    { map: 'Ascent', score: '13-7', winner: 'teamA', events: [] }
                ]
            });
        }
        res.json(cachedData);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getMatchDetails = (req, res) => {
    try {
        const { id } = req.params;
        if (!cachedData) cachedData = generateData(10);

        const series = cachedData.find(s => s.id === id);
        if (!series) return res.status(404).json({ error: 'Series not found' });

        res.json(series);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getPlayerStats = (req, res) => {
    try {
        const { id } = req.params;
        if (!cachedData) cachedData = generateData(10);

        // Find player across all teams in cached series
        let foundPlayer = null;
        for (const series of cachedData) {
            const teams = Object.values(series.teams);
            for (const team of teams) {
                foundPlayer = team.players.find(p => p.id === id);
                if (foundPlayer) break;
            }
            if (foundPlayer) break;
        }

        if (!foundPlayer) return res.status(404).json({ error: 'Player not found' });

        res.json(foundPlayer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getMatches,
    getMatchDetails,
    getPlayerStats
};
