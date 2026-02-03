const supabase = require('../config/supabase');

class TeamService {
    constructor() {
        this.mockTeams = [
            { id: 'liq-001', name: 'Team Liquid', tag: 'TL', region: 'EMEA', game: 'valorant' },
            { id: 'fnc-001', name: 'Fnatic', tag: 'FNC', region: 'EMEA', game: 'valorant' },
            { id: 'sen-001', name: 'Sentinels', tag: 'SEN', region: 'NA', game: 'valorant' }
        ];
    }

    /**
     * Lists all teams with optional filtering.
     */
    async getAllTeams() {
        // In Supabase mode, fetch from 'teams' table
        if (supabase && process.env.SUPABASE_URL) {
            const { data, error } = await supabase
                .from('teams')
                .select('*')
                .order('name', { ascending: true });

            if (error) throw error;
            return data;
        }

        // Mock Fallback
        return this.mockTeams;
    }

    /**
     * Finds a team by ID.
     */
    async getTeamById(id) {
        if (supabase && process.env.SUPABASE_URL) {
            const { data, error } = await supabase
                .from('teams')
                .select('*')
                .eq('id', id)
                .single();

            if (error) return null;
            return data;
        }

        // Mock Fallback
        const teams = await this.getAllTeams();
        return teams.find(t => t.id === id) || null;
    }

    /**
     * Creates a new team.
     */
    async createTeam(teamData) {
        if (supabase && process.env.SUPABASE_URL) {
            const { data, error } = await supabase
                .from('teams')
                .insert([{
                    name: teamData.name,
                    tag: teamData.tag,
                    region: teamData.region,
                    game: teamData.game || 'valorant'
                }])
                .select()
                .single();

            if (error) throw error;
            return data;
        }

        // Mock Implementation
        const newTeam = {
            id: `team-${Date.now()}`,
            ...teamData,
            game: teamData.game || 'valorant'
        };
        this.mockTeams.push(newTeam);
        return newTeam;
    }
}

module.exports = new TeamService();
