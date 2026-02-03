import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTeams, createTeam } from '../services/api';
import {
    Users,
    Search,
    Filter,
    TrendingUp,
    Target,
    Award,
    ChevronRight,
    Globe,
    Gamepad2,
    Plus,
    X,
    Save,
    AlertCircle
} from 'lucide-react';

const Teams = () => {
    const [teams, setTeams] = useState([]);
    const [filteredTeams, setFilteredTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('all');
    const [selectedGame, setSelectedGame] = useState('all');
    const [showAddModal, setShowAddModal] = useState(false);
    const [formLoading, setFormLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        tag: '',
        region: 'EMEA',
        game: 'valorant'
    });
    const navigate = useNavigate();

    const fetchTeams = async () => {
        setLoading(true);
        try {
            const result = await getTeams();
            setTeams(result.data);
            setFilteredTeams(result.data);
        } catch (error) {
            console.error("Failed to load teams", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    useEffect(() => {
        let filtered = teams;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(team =>
                team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (team.tag && team.tag.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        // Filter by region
        if (selectedRegion !== 'all') {
            filtered = filtered.filter(team => team.region === selectedRegion);
        }

        // Filter by game
        if (selectedGame !== 'all') {
            filtered = filtered.filter(team =>
                (team.game || 'valorant').toLowerCase() === selectedGame.toLowerCase()
            );
        }

        setFilteredTeams(filtered);
    }, [searchQuery, selectedRegion, selectedGame, teams]);

    const regions = ['all', 'EMEA', 'NA', 'AP', 'LATAM', ...new Set(teams.map(t => t.region).filter(Boolean))].filter((v, i, a) => a.indexOf(v) === i);
    const games = ['all', 'VALORANT', 'CS2', 'LEAGUE', ...new Set(teams.map(t => (t.game || 'valorant').toUpperCase()))].filter((v, i, a) => a.indexOf(v) === i);

    const handleViewDashboard = (teamId) => {
        navigate(`/dashboard/${teamId}`);
    };

    const handleAddTeam = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            await createTeam(formData);
            setShowAddModal(false);
            setFormData({ name: '', tag: '', region: 'EMEA', game: 'valorant' });
            await fetchTeams();
        } catch (error) {
            console.error("Failed to create team", error);
        } finally {
            setFormLoading(false);
        }
    };

    if (loading && teams.length === 0) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Users className="w-8 h-8 text-cyan-500" />
                        <h1 className="text-4xl font-black text-white tracking-tight">
                            TEAM <span className="text-cyan-500">REGISTRY</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 text-lg">
                        Comprehensive database of tracked teams and opponents
                    </p>
                </div>

                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-black rounded-xl hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all transform hover:-translate-y-1 active:translate-y-0"
                >
                    <Plus size={20} />
                    ADD NEW TEAM
                </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="glass-card p-4 border-l-4 border-cyan-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Teams</p>
                            <p className="text-3xl font-black text-white mt-1">{teams.length}</p>
                        </div>
                        <Target className="w-10 h-10 text-cyan-500/30" />
                    </div>
                </div>
                <div className="glass-card p-4 border-l-4 border-violet-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Regions</p>
                            <p className="text-3xl font-black text-white mt-1">{regions.length - 1}</p>
                        </div>
                        <Globe className="w-10 h-10 text-violet-500/30" />
                    </div>
                </div>
                <div className="glass-card p-4 border-l-4 border-rose-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Games</p>
                            <p className="text-3xl font-black text-white mt-1">{games.length - 1}</p>
                        </div>
                        <Gamepad2 className="w-10 h-10 text-rose-500/30" />
                    </div>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="glass-card p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search teams..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                        />
                    </div>

                    {/* Region Filter */}
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <select
                            value={selectedRegion}
                            onChange={(e) => setSelectedRegion(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all appearance-none cursor-pointer"
                        >
                            {regions.map(region => (
                                <option key={region} value={region} className="bg-slate-900">
                                    {region === 'all' ? 'All Regions' : region}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Game Filter */}
                    <div className="relative">
                        <Gamepad2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                        <select
                            value={selectedGame}
                            onChange={(e) => setSelectedGame(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all appearance-none cursor-pointer"
                        >
                            {games.map(game => (
                                <option key={game} value={game.toLowerCase()} className="bg-slate-900">
                                    {game === 'all' ? 'All Games' : game.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Results count */}
                <div className="mt-4 pt-4 border-t border-white/5">
                    <p className="text-sm text-slate-400">
                        Showing <span className="text-cyan-500 font-bold">{filteredTeams.length}</span> of <span className="font-bold">{teams.length}</span> teams
                    </p>
                </div>
            </div>

            {/* Teams Grid */}
            {filteredTeams.length === 0 ? (
                <div className="glass-card p-12 text-center">
                    <Target className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">No Teams Found</h3>
                    <p className="text-slate-400">Try adjusting your search or filters</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTeams.map((team) => (
                        <div
                            key={team.id}
                            className="group glass-card p-6 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:-translate-y-1"
                        >
                            {/* Team Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-black text-white mb-1 group-hover:text-cyan-400 transition-colors">
                                        {team.name}
                                    </h3>
                                    {team.tag && (
                                        <p className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest">
                                            [{team.tag}]
                                        </p>
                                    )}
                                </div>
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-500/20 flex items-center justify-center border border-cyan-500/30">
                                    <Award className="w-6 h-6 text-cyan-400" />
                                </div>
                            </div>

                            {/* Team Info */}
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-slate-500" />
                                    <span className="text-sm text-slate-400">
                                        Region: <span className="text-white font-semibold">{team.region || 'Unknown'}</span>
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Gamepad2 className="w-4 h-4 text-slate-500" />
                                    <span className="text-sm text-slate-400">
                                        Game: <span className="text-white font-semibold">{(team.game || 'VALORANT').toUpperCase()}</span>
                                    </span>
                                </div>
                            </div>

                            {/* Action Button */}
                            <button
                                onClick={() => handleViewDashboard(team.id)}
                                className="w-full mt-4 px-4 py-2.5 bg-cyan-500/10 hover:bg-cyan-500 border border-cyan-500/30 hover:border-cyan-500 rounded-lg text-cyan-400 hover:text-black font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                            >
                                <TrendingUp className="w-4 h-4" />
                                View Analysis
                                <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Team Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => !formLoading && setShowAddModal(false)}></div>
                    <div className="glass-card w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-300 overflow-hidden">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-cyan-500/10 to-transparent">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 border border-cyan-500/30">
                                    <Users size={20} />
                                </div>
                                <h2 className="text-xl font-black text-white uppercase tracking-tight">Add New <span className="text-cyan-500">Team</span></h2>
                            </div>
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-400 hover:text-white"
                                disabled={formLoading}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <form onSubmit={handleAddTeam} className="p-6 space-y-5">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Team Name</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Natus Vincere"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all font-bold"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Team Tag (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="e.g. NAVI"
                                    value={formData.tag}
                                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all font-bold"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Region</label>
                                    <select
                                        value={formData.region}
                                        onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 transition-all font-bold appearance-none cursor-pointer"
                                    >
                                        <option value="EMEA" className="bg-slate-900">EMEA</option>
                                        <option value="NA" className="bg-slate-900">NA</option>
                                        <option value="AP" className="bg-slate-900">AP</option>
                                        <option value="LATAM" className="bg-slate-900">LATAM</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Primary Game</label>
                                    <select
                                        value={formData.game}
                                        onChange={(e) => setFormData({ ...formData, game: e.target.value })}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 transition-all font-bold appearance-none cursor-pointer"
                                    >
                                        <option value="valorant" className="bg-slate-900">VALORANT</option>
                                        <option value="cs2" className="bg-slate-900">CS2</option>
                                        <option value="league" className="bg-slate-900">LEAGUE</option>
                                    </select>
                                </div>
                            </div>

                            <div className="pt-4 flex flex-col gap-3">
                                <button
                                    type="submit"
                                    disabled={formLoading}
                                    className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 group"
                                >
                                    {formLoading ? (
                                        <RefreshCw size={18} className="animate-spin" />
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            SAVE TEAM DATA
                                        </>
                                    )}
                                </button>
                                <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                                    <AlertCircle size={12} className="text-cyan-500" />
                                    New entities are synced immediately to global registry
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Teams;
