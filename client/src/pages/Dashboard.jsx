import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTeamAnalysis, getTopInsights, getTeamReport, getMatchTest } from '../services/api';
import ScoutingCard from '../components/ScoutingCard';
import TacticalProfile from '../components/TacticalProfile';
import ActionPlan from '../components/ActionPlan';
import ReportCard from '../components/ReportCard';
import PlayerTendencies from '../components/PlayerTendencies';
import MapHeatmap from '../components/MapHeatmap';
import { ShieldAlert, TrendingUp, Target, Brain, Activity } from 'lucide-react';

const Dashboard = () => {
    const { teamId } = useParams(); // Get teamId from URL
    const [data, setData] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [insights, setInsights] = useState(null);
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Determine team name.
                // In a real app we'd fetch team details by ID. 
                // Currently our backend mock relies on 'Team Liquid' or similar names for analysis
                // But let's assume teamId passed is adequate for the mock or we map it.
                // For MVP: if teamId is present, we try to use it as the Name or map it.
                // The existing getMatchTest() endpoint returns data for "Team Liquid" always.
                // Let's modify logic to respect the routed team if possible, or fallback.

                let teamName = teamId || 'Team Liquid';

                // If it's an ID like 'liq-001', mapping logic would go here.
                if (teamId === 'liq-001') teamName = 'Team Liquid';
                if (teamId === 'fnc-001') teamName = 'Fnatic';

                // Fetch basic match data (Still using test endpoint for MVP structure)
                const matchResult = await getMatchTest();
                // Override opponent name locally for display consistent with selection
                const displayData = { ...matchResult.data, opponent: teamName };
                setData(displayData);

                // Fetch pattern analysis, scored insights, and AI report concurrently
                const [analysisResult, insightsResult, reportResult] = await Promise.all([
                    getTeamAnalysis(teamName),
                    getTopInsights(teamName),
                    getTeamReport(teamName).catch(e => ({ data: null }))
                ]);

                setAnalysis(analysisResult.data);
                setInsights(insightsResult.data);
                if (reportResult?.data) {
                    setReport(reportResult.data);
                }
            } catch (error) {
                console.error("Failed to load scouting data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [teamId]);

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-cyan-500 font-bold animate-pulse uppercase tracking-widest text-xs">Synchronizing Intelligence...</p>
            </div>
        </div>
    );

    if (!data) return <div className="text-rose-400 p-8">Error loading report. Check backend status.</div>;

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-12">
            {/* Header Section */}
            <header className="relative overflow-hidden p-8 rounded-3xl bg-slate-900/50 border border-white/10 shadow-2xl backdrop-blur-xl">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Activity className="text-cyan-400 w-4 h-4" />
                            <span className="text-cyan-400 font-black tracking-[0.3em] text-[10px] uppercase">Active Engagement</span>
                        </div>
                        <h1 className="text-5xl font-black text-white mb-3 tracking-tight">
                            OPPONENT: <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">{data.opponent.toUpperCase()}</span>
                        </h1>
                        <p className="text-slate-400 max-w-2xl text-lg leading-relaxed">
                            {report ? report.report.split('\n')[0].replace('### ', '') : data.scouting_report.summary}
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                        <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Calculated Threat</div>
                        <div className={`px-6 py-3 rounded-2xl font-black text-3xl border-2 shadow-lg transition-transform hover:scale-105 duration-300 ${data.scouting_report.threat_level === 'High'
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-500 shadow-rose-500/20'
                            : 'bg-amber-500/10 border-amber-500/30 text-amber-500 shadow-amber-500/20'
                            }`}>
                            {data.scouting_report.threat_level.toUpperCase()}
                        </div>
                    </div>
                </div>
                {/* Abstract Background element */}
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Tactical Analysis */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <ScoutingCard
                            title="Opponent Tendencies"
                            content={data.scouting_report.tendencies}
                            type="warning"
                        />
                        <ScoutingCard
                            title="Counter-Play Strategies"
                            content={data.scouting_report.counter_play}
                            type="success"
                        />
                    </div>

                    <ActionPlan insights={insights} />

                    <PlayerTendencies teamName={data?.opponent} />

                    <ReportCard report={report} />
                </div>

                {/* Right Column: Strategic Profile */}
                <div className="lg:col-span-4 space-y-8">
                    <TacticalProfile analysis={analysis} />

                    <MapHeatmap mapName="Ascent" />

                    {/* Coach Intelligence */}
                    <div className="glass-card p-6 border-l-4 border-purple-500">
                        <div className="flex items-center gap-2 mb-4">
                            <Brain className="w-5 h-5 text-purple-400" />
                            <h3 className="text-white font-black text-sm uppercase tracking-widest">Coach Intelligence</h3>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-2 -top-2 text-4xl text-white/5 font-serif">"</span>
                            <p className="text-sm italic text-slate-300 leading-relaxed relative z-10">
                                {analysis?.summary || "Focus on their mid-round rotations. They tend to over-commit when they have utility advantage."}
                            </p>
                        </div>
                    </div>

                    {/* Recent Match History */}
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-white font-black text-xs uppercase tracking-[0.2em]">Match History</h3>
                            <span className="text-[10px] text-gray-500 font-bold uppercase">Latest 5</span>
                        </div>
                        <div className="space-y-3">
                            {data.recent_results && data.recent_results.map((match, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${match.result === 'W' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'
                                            }`}>
                                            {match.result}
                                        </div>
                                        <div>
                                            <p className="text-white text-xs font-bold">{match.map}</p>
                                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">{match.tournament || 'Champions Tour'}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-mono font-bold text-gray-400 group-hover:text-white transition-colors">{match.score}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Meta Performance */}
                    <div className="glass-card p-6 flex items-center justify-between bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-500/20 rounded-2xl">
                                <TrendingUp className="text-emerald-500 w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-[10px] text-emerald-500/70 font-black uppercase tracking-widest mb-1">Win Correlation</div>
                                <div className="text-2xl font-black text-white font-mono">64.2%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
