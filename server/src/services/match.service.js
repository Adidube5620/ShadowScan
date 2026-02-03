const supabase = require('../config/supabase');
const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../../data/scouting_data.json');

class MatchService {
    async getLatestMatch(teamName) {
        // 1. Try Local File for "Solaris Collective" or if teamName matches
        try {
            if (fs.existsSync(DATA_PATH)) {
                const rawData = fs.readFileSync(DATA_PATH, 'utf8');
                const jsonData = JSON.parse(rawData);

                if (jsonData.team?.teamName?.toLowerCase() === teamName?.toLowerCase()) {
                    // Return the full rich data structure
                    return {
                        source: 'file',
                        ...jsonData,
                        // Normalize slightly for existing consumers
                        opponent: jsonData.matchHistory?.[0]?.opponent,
                        game: "VALORANT",
                        stats: jsonData.aggregatedStats,
                        insights: jsonData.scoutingInsights
                    };
                }
            }
        } catch (err) {
            console.warn('Local data read failed:', err.message);
        }

        // If Supabase is connected, try to fetch real data
        if (supabase) {
            try {
                // Example query - schema might differ based on final implementation
                // For now, we will just log that we are skipping DB to use robust mock data
                // until the user actually provides credentials and runs migrations.
                // const { data, error } = await supabase
                //     .from('matches')
                //     .select('*')
                //     .eq('team_a_name', teamName)
                //     .single();

                // if (!error && data) return data;
            } catch (err) {
                console.error('Database fetch failed:', err.message);
            }
        }

        // Fallback Mock Data (Robust) - for teams NOT in our local file
        return {
            opponent: teamName || "Team Liquid",
            game: "VALORANT",
            scouting_report: {
                summary: "Aggressive early game, high reliance on pick potential.",
                tendencies: [
                    "Mid-to-A rotations (70% frequency)",
                    "Heavy utility usage on executes",
                    "Breach/Jett combo on fracture"
                ],
                threat_level: "High",
                counter_play: "Play defensive cross-fires; avoid early individual duels. Use utility to delay their executes."
            },
            recent_results: [
                { result: "W", score: "13-11", map: "Ascent" },
                { result: "L", score: "9-13", map: "Haven" },
                { result: "W", score: "13-5", map: "Fracture" }
            ]
        };
    }
}


module.exports = new MatchService();
