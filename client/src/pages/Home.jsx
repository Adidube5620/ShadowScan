import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTeams } from '../services/api';
import { Users, ChevronRight, Activity } from 'lucide-react';

const Home = () => {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const result = await getTeams();
                setTeams(result.data);
            } catch (error) {
                console.error("Failed to load teams", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTeams();
    }, []);

    const handleSelectTeam = (teamId) => {
        // In a real app, we would navigate to /dashboard/:teamId
        // For now, since our backend logic relies on Name, we might pass name or ID.
        // The current dashboard fetches 'test' match which returns Liquid. 
        // We will just navigate to /dashboard for now and let it be dynamic later 
        // OR we pass the team ID/Name.
        // Let's assume we want to view the dashboard for the selected team.
        navigate(`/dashboard/${teamId}`);
    };

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-5xl font-black text-white mb-4 tracking-tight">
                    SHADOW<span className="text-cyan-500">SCAN</span>
                </h1>
                <p className="text-slate-400 text-xl max-w-2xl mx-auto">
                    Select an opponent to initiate tactical analysis and generate automated scouting reports.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                    <div
                        key={team.id}
                        onClick={() => handleSelectTeam(team.id)}
                        className="group relative overflow-hidden glass-card p-6 cursor-pointer hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1 block"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Activity size={64} className="text-cyan-500 transform rotate-12" />
                        </div>

                        <div className="relative z-10 flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-white mb-1">{team.name}</h3>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{team.region}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-black transition-colors">
                                <ChevronRight size={20} />
                            </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2">
                            <span className="inline-block px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-wider group-hover:bg-cyan-900/30 group-hover:text-cyan-400 transition-colors">
                                {team.game || 'VALORANT'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
