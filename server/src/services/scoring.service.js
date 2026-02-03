/**
 * Insight Scoring Service
 * Ranks tactical insights based on Frequency, Win Impact, and Recency.
 */

class InsightScoringService {
    /**
     * Scores and ranks a list of raw insights.
     * @param {Array} insights - Array of insight objects.
     * @param {number} limit - Number of top insights to return.
     * @returns {Array} - Ranked insights.
     */
    scoreInsights(insights, limit = 5) {
        if (!insights || !Array.isArray(insights)) return [];

        const scored = insights.map(insight => {
            const f = insight.frequency || 0; // 0-1 normalized
            const i = insight.winImpact || 0; // 0-1 normalized
            const r = this._calculateRecency(insight.timestamp); // 0-1 normalized

            // Formula: (F * 0.3) + (I * 0.4) + (R * 0.3)
            const score = (f * 0.3) + (i * 0.4) + (r * 0.3);

            return {
                ...insight,
                score: parseFloat(score.toFixed(2)),
                metrics: { frequency: f, impact: i, recency: r }
            };
        });

        // Sort by score descending and take top N
        return scored
            .sort((a, b) => b.score - a.score)
            .slice(0, limit);
    }

    /**
     * Calculates a recency score (Time Decay).
     * @private
     */
    _calculateRecency(timestamp) {
        if (!timestamp) return 0.5; // Default middle-ground

        const now = Date.now();
        const insightTime = new Date(timestamp).getTime();
        const diffDays = (now - insightTime) / (1000 * 60 * 60 * 24);

        // Exponential decay: e^(-0.1 * days)
        // This makes an insight worth ~0.37 after 10 days.
        return Math.exp(-0.1 * diffDays);
    }
}

module.exports = new InsightScoringService();
