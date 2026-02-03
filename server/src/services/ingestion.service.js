const supabase = require('../config/supabase');

class IngestionService {
    /**
     * Normalizes and ingests raw GRID-like match data.
     * @param {Object} rawData - The raw JSON from GRID.
     */
    async ingestMatch(rawData) {
        const normalized = this._normalize(rawData);

        if (!supabase) {
            console.log('[Ingestion] No Supabase client. Normalized Output for Demo:', JSON.stringify(normalized, null, 2));
            return normalized;
        }

        try {
            // 1. Upsert Teams
            await this._upsertTeams(normalized.teams);

            // 2. Upsert Match
            const { data: matchData, error: matchError } = await supabase
                .from('matches')
                .upsert(normalized.match)
                .select()
                .single();

            if (matchError) throw matchError;

            // 3. Upsert Rounds (for VALORANT)
            if (normalized.game === 'valorant' && normalized.rounds) {
                const roundsWithMatchId = normalized.rounds.map(r => ({ ...r, match_id: matchData.id }));
                await supabase.from('val_rounds').upsert(roundsWithMatchId);
            }

            return { success: true, matchId: matchData.id };
        } catch (error) {
            console.error('[Ingestion] Error during Supabase upsert:', error.message);
            throw error;
        }
    }

    /**
     * Internal normalization logic for GRID-like data format.
     * @private
     */
    _normalize(raw) {
        // GRID structure usually has series > match > segments/rounds
        const series = raw.series || {};
        const match = raw.match || {};

        return {
            game: raw.game || 'valorant',
            teams: [
                { name: raw.teamA.name, tag: raw.teamA.tag, game: raw.game },
                { name: raw.teamB.name, tag: raw.teamB.tag, game: raw.game }
            ],
            match: {
                match_date: raw.startTime || new Date().toISOString(),
                game: raw.game || 'valorant',
                tournament_name: raw.tournament || 'Champions Tour',
                team_a_score: raw.scoreA,
                team_b_score: raw.scoreB,
                metadata: {
                    map: raw.map,
                    patch: raw.patch,
                    mode: raw.mode
                }
            },
            rounds: raw.rounds ? raw.rounds.map(r => ({
                round_number: r.number,
                winning_side: r.winningSide, // 'attack' or 'defense'
                win_type: r.winType, // 'Elimination', 'Detonation', etc
                spike_planted: r.spikePlanted || false
            })) : []
        };
    }

    async _upsertTeams(teams) {
        for (const team of teams) {
            await supabase.from('teams').upsert(team, { onConflict: 'name' });
        }
    }
}

module.exports = new IngestionService();
