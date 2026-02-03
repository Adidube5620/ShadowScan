import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
});

export const getMatchTest = async () => {
    try {
        const response = await api.get('/matches/test');
        return response.data;
    } catch (error) {
        console.error('Error fetching match data:', error);
        throw error;
    }
};

export const getTeamAnalysis = async (teamName, mapName = null) => {
    try {
        const response = await api.get(`/analysis/${encodeURIComponent(teamName)}`, {
            params: { mapName }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching analysis:', error);
        throw error;
    }
};

export const getTopInsights = async (teamName) => {
    try {
        const response = await api.get(`/insights/top`, { params: { teamName } });
        return response.data;
    } catch (error) {
        console.error('Error fetching insights:', error);
        throw error;
    }
};

export const getTeamReport = async (teamName) => {
    try {
        // Using the standardized endpoint structure: /api/report/:teamId
        // In a real app, we'd map teamName to ID, but here we can just pass the name as ID for the mock
        const response = await api.get(`/report/${encodeURIComponent(teamName)}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching report:', error);
        throw error;
    }
};

export const getTeams = async () => {
    try {
        const response = await api.get('/teams');
        return response.data;
    } catch (error) {
        console.error('Error fetching teams:', error);
        throw error;
    }
};

export const createTeam = async (teamData) => {
    try {
        const response = await api.post('/teams', teamData);
        return response.data;
    } catch (error) {
        console.error('Error creating team:', error);
        throw error;
    }
};

export const getCounterStrat = async (teamName, mapName = null) => {
    try {
        const response = await api.get(`/report/counter-strat/${encodeURIComponent(teamName)}`, {
            params: { mapName }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching counter-strat:', error);
        throw error;
    }
};

export default api;
