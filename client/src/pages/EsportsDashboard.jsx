import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Users, History, Activity, ChevronRight, Sparkles } from 'lucide-react';
import ReportCard from '../components/ReportCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const EsportsDashboard = () => {
    const [matches, setMatches] = useState([]);
    const [selectedSeries, setSelectedSeries] = useState(null);
    const [loading, setLoading] = useState(true);
    const [report, setReport] = useState(null);
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        fetchMatches();
    }, []);

    const fetchMatches = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/esports/matches');
            setMatches(response.data);
            if (response.data.length > 0) setSelectedSeries(response.data[0]);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching matches:', error);
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-white">Loading Digital Arena...</div>;

    const aggregatePlayerStats = () => {
        if (!selectedSeries) return [];
        const players = [
            ...selectedSeries.teams.teamA.players,
            ...selectedSeries.teams.teamB.players
        ];
        return players.map(p => ({
            name: p.nickname,
            rating: parseFloat(p.stats.rating),
            adr: p.stats.adr
        }));
    };

    const handleGenerateReport = async () => {
        if (!selectedSeries) return;
        setGenerating(true);
        setReport(null);
        try {
            // Generate report for Team A (Focus Team)
            const response = await axios.post('http://localhost:5000/api/report/generate', {
                teamName: selectedSeries.teams.teamA.name
            });
            setReport(response.data);
        } catch (error) {
            console.error('Report generation failed:', error);
        }
        setGenerating(false);
    };

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-slate-200 p-6 font-sans">
            {/* Header */}
            <header className="mb-8 flex justify-between items-center bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 backdrop-blur-md">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Nebula Esports Command
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">Simulated Live Data Feed • GRID-Style</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <div className="text-xs text-slate-500 uppercase tracking-widest">Server Status</div>
                        <div className="flex items-center gap-2 text-emerald-400 font-mono">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                            ONLINE
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-6">
                {/* Match List Sidebar */}
                <div className="col-span-12 lg:col-span-3 space-y-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                        <History size={18} className="text-cyan-400" /> Recent Series
                    </h2>
                    {matches.length === 0 ? (
                        <div className="p-8 text-center bg-zinc-900/40 rounded-xl border border-dashed border-zinc-800 text-slate-500">
                            <p>No active matches found.</p>
                            <p className="text-xs mt-2">Check server status.</p>
                        </div>
                    ) : (
                        matches.map((series) => (
                            <div
                                key={series.id}
                                onClick={() => setSelectedSeries(series)}
                                className={`p-4 rounded-xl border transition-all cursor-pointer ${selectedSeries?.id === series.id
                                    ? 'bg-zinc-800 border-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                                    : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700'
                                    }`}
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded text-slate-400 font-mono">
                                        {series.format}
                                    </span>
                                    <span className={`text-[10px] font-bold ${series.status === 'LIVE' ? 'text-rose-500' : 'text-slate-500'}`}>
                                        {series.status}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="text-center flex-1">
                                        <div className="font-bold text-lg">{series.teams.teamA.tag}</div>
                                        <div className="text-2xl font-black text-cyan-400">{series.score[series.teams.teamA.tag]}</div>
                                    </div>
                                    <div className="px-4 text-slate-600 font-black">VS</div>
                                    <div className="text-center flex-1">
                                        <div className="font-bold text-lg">{series.teams.teamB.tag}</div>
                                        <div className="text-2xl font-black text-blue-500">{series.score[series.teams.teamB.tag]}</div>
                                    </div>
                                </div>
                            </div>
                        )))}
                </div>

                {/* Main Content Area */}
                <div className="col-span-12 lg:col-span-9 space-y-6">
                    {selectedSeries && (
                        <>
                            {/* Series Headline */}
                            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold flex items-center gap-3">
                                            <Trophy size={24} className="text-amber-400" />
                                            {selectedSeries.competition}
                                        </h3>
                                        <div className="flex items-center gap-4 mt-2">
                                            <span className="text-slate-400 flex items-center gap-1 text-sm">
                                                <Users size={14} /> {selectedSeries.teams.teamA.name} vs {selectedSeries.teams.teamB.name}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={handleGenerateReport}
                                            disabled={generating}
                                            className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <Sparkles size={16} className={generating ? "animate-spin" : ""} />
                                            {generating ? 'ANALYZING MATCH DATA...' : 'GENERATE SCOUTING REPORT'}
                                        </button>
                                        <div className="bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-lg font-mono text-sm border border-cyan-500/20 flex items-center">
                                            ID: {selectedSeries.id.slice(0, 8)}
                                        </div>
                                    </div>
                                </div>

                                {/* Player Stats Chart */}
                                <div className="h-[300px] w-full mt-4">
                                    <h4 className="text-sm font-semibold mb-4 text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                        <Activity size={16} /> Player Performance Matrix (Rating)
                                    </h4>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={aggregatePlayerStats()}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                            <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                            <YAxis domain={[0, 2]} stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                                                itemStyle={{ color: '#22d3ee' }}
                                            />
                                            <Bar dataKey="rating" fill="url(#colorRating)" radius={[4, 4, 0, 0]} />
                                            <defs>
                                                <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
                                                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.4} />
                                                </linearGradient>
                                            </defs>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* AI Report Card Section */}
                            {report && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <ReportCard report={report} />
                                </div>
                            )}

                            {/* Match Timeline / Log */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                                    <h4 className="text-sm font-semibold mb-4 text-slate-400 uppercase tracking-widest">Live Kill Feed (Map 1)</h4>
                                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                        {selectedSeries.matches[0]?.events.map((event, i) => (
                                            <div key={i} className="flex items-center justify-between text-sm p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/50">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-cyan-400 font-bold">{event.attacker}</span>
                                                    <span className="text-slate-500">killed</span>
                                                    <span className="text-rose-400 font-bold">{event.victim}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                                                    {event.weapon}
                                                    {event.headshot && <span className="text-amber-500 text-[10px] border border-amber-500/20 px-1 rounded">HS</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
                                    <h4 className="text-sm font-semibold mb-4 text-slate-400 uppercase tracking-widest">Series Roster</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-4">
                                            <div className="text-cyan-400 font-bold border-b border-cyan-400/20 pb-1">{selectedSeries.teams.teamA.tag}</div>
                                            {selectedSeries.teams.teamA.players.map(p => (
                                                <div key={p.id} className="text-xs">
                                                    <div className="font-bold">{p.nickname}</div>
                                                    <div className="text-slate-500 italic">{p.role}</div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="space-y-4">
                                            <div className="text-blue-500 font-bold border-b border-blue-500/20 pb-1">{selectedSeries.teams.teamB.tag}</div>
                                            {selectedSeries.teams.teamB.players.map(p => (
                                                <div key={p.id} className="text-xs">
                                                    <div className="font-bold">{p.nickname}</div>
                                                    <div className="text-slate-500 italic">{p.role}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EsportsDashboard;
