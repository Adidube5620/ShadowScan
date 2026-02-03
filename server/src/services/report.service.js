/**
 * AI Report Generation Service
 * Handles prompt construction and LLM interaction for scouting reports.
 */

class ReportService {
    /**
     * Generates a coach-ready scouting report.
     * @param {string} teamName - The team being analyzed.
     * @param {number} sampleSize - Number of matches analyzed.
     * @param {Array} insights - Structured insights to process.
     * @returns {Promise<string>} - The generated report.
     */
    async generateReport(teamName, sampleSize, insights) {
        const prompt = this._constructPrompt(teamName, sampleSize, insights);

        // In a production environment, you would call an LLM API here.
        // For this MVP, we simulate the AI response based on the design rules.
        return this._simulateAIResponse(teamName, insights);
    }

    /**
     * Constructs the high-fidelity prompt for the LLM.
     * @private
     */
    _constructPrompt(teamName, sampleSize, insights) {
        const insightsStr = insights.map(i => `- ${i.text} (Priority: ${i.score})`).join('\n');

        return `
Role: Professional VALORANT Head Coach
Task: Generate a scouting report for Team ${teamName} based on ${sampleSize} recent matches.
Data:
${insightsStr}

Rules:
1. Use bullet points for tactical recommendations.
2. Use professional, actionable language (e.g., "Exploit", "Prioritize", "Maintain discipline").
3. DO NOT speculate. Only refer to the provided data.
4. Keep the summary under 100 words.
5. Focus on how to BEAT this team.
        `.trim();
    }

    /**
     * Generates a 3-step anti-strat based on opponent data.
     */
    async generateCounterStrat(teamName, mapName, analysisData) {
        // In prod, this would hit an LLM with the analysis data as context.
        return this._simulateCounterStratResponse(teamName, mapName);
    }

    /**
     * Simulates an LLM response for the MVP.
     * @private
     */
    _simulateAIResponse(teamName, insights) {
        // Dynamic generation based on actual input insights
        if (!insights || insights.length === 0) {
            return `### Tactical Briefing: ${teamName}\n* No significant patterns detected in recent matches.`;
        }

        const critical = insights.filter(i => i.score >= 8);
        const others = insights.filter(i => i.score < 8).slice(0, 3);

        const primaryThreat = critical.length > 0 ? critical[0].text : "Balanced Team Play";

        let report = `### Tactical Briefing: ${teamName}\n\n`;
        report += `*   **Primary Threat**: ${primaryThreat}\n`;

        // Add other insights dynamically
        others.forEach((insight, idx) => {
            const label = idx === 0 ? "Strategic Priority" : idx === 1 ? "Actionable Counter" : "Key Takeaway";
            report += `*   **${label}**: ${insight.text}\n`;
        });

        if (others.length === 0 && critical.length > 1) {
            report += `*   **Secondary Threat**: ${critical[1].text}\n`;
        }

        return report;
    }

    /**
     * Simulates a tactical counter-strat for the MVP.
     */
    _simulateCounterStratResponse(teamName, mapName = 'All Maps') {
        const plans = [
            {
                step1: `Exploit ${teamName}'s slow rotations by pushing Mid early (1:35).`,
                step2: "Save utility for late-round site retakes on B-site.",
                step3: "Focus on double-contact entry to nullify their Operator player."
            },
            {
                step1: `Hard-counter their aggression with a 4-1 default on ${mapName}.`,
                step2: "Use smoke-blooms to cut off their 'A-Long' sightlines.",
                step3: "Play for 'Post-Plant' utility drain instead of aggressive dry-peaks."
            }
        ];

        const selectedPlan = plans[Math.floor(Math.random() * plans.length)];
        return {
            teamName,
            mapName,
            plan: selectedPlan,
            timestamp: new Date().toISOString()
        };
    }
}

module.exports = new ReportService();
