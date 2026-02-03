/**
 * Demo Service
 * Serves pre-cached, static data for instant load performance in demo scenarios.
 */
class DemoService {
    constructor() {
        this.cache = {
            'liq-001': {
                team: { id: 'liq-001', name: 'Team Liquid', tag: 'TL', region: 'EMEA', game: 'valorant' },
                analysis: {
                    team: 'Team Liquid',
                    recentForm: 'W L W W L',
                    sitePreferences: {
                        confidence: 0.85,
                        insight: "Strong preference for A-Site execution with coordinated utility.",
                        data: { "A": 65, "B": 35 }
                    },
                    pistolPerformance: {
                        winPercentage: 75,
                        insight: "Excellent pistol round conversion rate."
                    },
                    aggressionMetrics: {
                        label: "Measured Aggression",
                        score: 72,
                        firstBloodRatio: 1.2,
                        style: "Standard"
                    },
                    summary: "Disciplined tactical approach with heavy reliance on A-site takes."
                },
                insights: [
                    { id: 1, text: "High A-Site execute preference (65%)", type: "CRITICAL", score: 9.2 },
                    { id: 2, text: "Elite pistol round win rate (75%)", type: "STRENGTH", score: 8.5 },
                    { id: 3, text: "Slow mid-round rotations", type: "WEAKNESS", score: 7.8 },
                    { id: 4, text: "Vulnerable to aggressive B-pushes", type: "WEAKNESS", score: 7.2 },
                    { id: 5, text: "High utility usage on early rounds", type: "HABIT", score: 6.5 }
                ],
                report: {
                    report: "### Tactical Briefing: Team Liquid\n\n*   **Primary Threat**: High A-Site execute preference (65%)\n*   **Actionable Counter**: Stack A-site with sentinel utility to delay their coordinated hits.\n*   **Strategic Priority**: Exploit their slow mid-round rotations by faking A and quickly pivoting B.\n*   **Key Takeaway**: Do not allow them to set up comfortably; disrupt their default early."
                }
            },
            'fnc-001': {
                team: { id: 'fnc-001', name: 'Fnatic', tag: 'FNC', region: 'EMEA', game: 'valorant' },
                analysis: {
                    team: 'Fnatic',
                    recentForm: 'W W W W W',
                    sitePreferences: {
                        confidence: 0.92,
                        insight: "Balanced attack but highly efficient mid-control.",
                        data: { "A": 45, "B": 55 }
                    },
                    pistolPerformance: {
                        winPercentage: 60,
                        insight: "Average pistol conversion, excels in gun rounds."
                    },
                    aggressionMetrics: {
                        label: "Calculated Chaos",
                        score: 85,
                        firstBloodRatio: 1.4,
                        style: "Aggressive"
                    },
                    summary: "Highly aggressive map control with superior mechanical skill."
                },
                insights: [
                    { id: 1, text: "Dominant Mid control usage", type: "CRITICAL", score: 9.5 },
                    { id: 2, text: "High first-blood success rate (1.4)", type: "STRENGTH", score: 8.8 },
                    { id: 3, text: "Over-rotates on fake information", type: "WEAKNESS", score: 7.5 },
                    { id: 4, text: "Precise utility combinations", type: "STRENGTH", score: 7.2 },
                    { id: 5, text: "Predictable B-retake pathing", type: "WEAKNESS", score: 6.8 }
                ],
                report: {
                    report: "### Tactical Briefing: Fnatic\n\n*   **Primary Threat**: Dominant Match Control\n*   **Actionable Counter**: Contest Mid early to deny them map info and split options.\n*   **Strategic Priority**: Use fake executes to force their heavy rotations, then hit the weak site.\n*   **Key Takeaway**: Trade fragging is essential; isolate their duelists to break their momentum."
                }
            },
            'sen-001': {
                team: { id: 'sen-001', name: 'Sentinels', tag: 'SEN', region: 'NA', game: 'valorant' },
                analysis: {
                    team: 'Sentinels',
                    recentForm: 'L W L W L',
                    sitePreferences: {
                        confidence: 0.75,
                        insight: "Unpredictable site selection, relies on individual plays.",
                        data: { "A": 50, "B": 50 }
                    },
                    pistolPerformance: {
                        winPercentage: 50,
                        insight: "Coin-flip performances on eco rounds."
                    },
                    aggressionMetrics: {
                        label: "Loose & Fast",
                        score: 90,
                        firstBloodRatio: 1.1,
                        style: "Explosive"
                    },
                    summary: "Loose playstyle relying on individual heroics and fast retakes."
                },
                insights: [
                    { id: 1, text: "Unpredictable/Loose Playstyle", type: "CRITICAL", score: 8.9 },
                    { id: 2, text: "High reliance on Operator holds", type: "STRENGTH", score: 8.2 },
                    { id: 3, text: "Disorganized retakes on A", type: "WEAKNESS", score: 7.9 },
                    { id: 4, text: "Vulnerable to anti-eco rushes", type: "WEAKNESS", score: 7.4 },
                    { id: 5, text: "Strong B-site anchor", type: "STRENGTH", score: 6.9 }
                ],
                report: {
                    report: "### Tactical Briefing: Sentinels\n\n*   **Primary Threat**: Unpredictable/Loose Playstyle\n*   **Actionable Counter**: Play disciplined defaults and wait for them to over-peek.\n*   **Strategic Priority**: Use utility to clear common Operator angles, specifically Long A.\n*   **Key Takeaway**: Their retakes are chaotic; plant open and play for post-plant trades."
                }
            }
        };
    }

    getDemoTeam(id) {
        return this.cache[id]?.team || null;
    }

    getAllDemoTeams() {
        return Object.values(this.cache).map(item => item.team);
    }

    getDemoAnalysis(id, mapName = null) {
        const baseAnalysis = this.cache[id]?.analysis;
        if (!baseAnalysis) return null;

        // Clone to avoid modifying cache
        const analysis = JSON.parse(JSON.stringify(baseAnalysis));

        // Add trend data (randomized but consistent for demo)
        analysis.aggressionMetrics.trend = analysis.aggressionMetrics.score > 75 ? 'up' : 'down';
        analysis.pistolPerformance.trend = analysis.pistolPerformance.winPercentage > 60 ? 'up' : 'down';

        // If a specific map is requested, vary the data slightly to make it look "filtered"
        if (mapName && mapName !== 'all') {
            const seed = mapName.length;
            analysis.sitePreferences.insight = `Map ${mapName}: ` + analysis.sitePreferences.insight;
            analysis.aggressionMetrics.score = Math.min(100, analysis.aggressionMetrics.score + (seed % 10));
            analysis.pistolPerformance.winPercentage = Math.max(0, analysis.pistolPerformance.winPercentage - (seed % 5));

            // Add map-specific Hot Zones
            analysis.hotZones = [
                { x: 30 + (seed % 10), y: 40 + (seed % 15), intensity: 0.8, label: 'A Entry' },
                { x: 70 - (seed % 5), y: 30 + (seed % 20), intensity: 0.9, label: 'B Heaven' },
                { x: 50, y: 60 - (seed % 10), intensity: 0.6, label: 'Mid' }
            ];
        } else {
            // Default Hot Zones for "All Maps"
            analysis.hotZones = [
                { x: 25, y: 35, intensity: 0.7, label: 'Site A' },
                { x: 75, y: 25, intensity: 0.85, label: 'Site B' },
                { x: 50, y: 55, intensity: 0.5, label: 'Mid Choke' }
            ];
        }

        return analysis;
    }

    getDemoInsights(id) {
        return this.cache[id]?.insights || null;
    }

    getDemoReport(id) {
        return this.cache[id]?.report || null;
    }
}

module.exports = new DemoService();
