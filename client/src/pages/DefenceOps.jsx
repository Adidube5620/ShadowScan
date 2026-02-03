import React, { useEffect, useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
    Shield,
    Zap,
    Activity,
    Target,
    Crosshair,
    AlertCircle,
    ChevronDown,
    Map as MapIcon,
    ShieldAlert,
    Clock,
    Flame,
    Download,
    TrendingUp,
    TrendingDown
} from 'lucide-react';
import { getTeams, getTeamAnalysis, getCounterStrat } from '../services/api';
import Heatmap from '../components/Heatmap';
import { Sparkles, X, BrainCircuit, ListChecks } from 'lucide-react';

const DefenceOps = () => {
    const [teams, setTeams] = useState([]);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [selectedMap, setSelectedMap] = useState('all');
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isExporting, setIsExporting] = useState(false);
    const [isGeneratingStrat, setIsGeneratingStrat] = useState(false);
    const [currentStrat, setCurrentStrat] = useState(null);
    const reportRef = useRef(null);

    const maps = ['all', 'Ascent', 'Bind', 'Haven', 'Icebox', 'Split', 'Fracture', 'Pearl', 'Lotus', 'Abyss'];

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const teamsResult = await getTeams();
                setTeams(teamsResult.data);
                if (teamsResult.data.length > 0) {
                    const firstTeam = teamsResult.data[0];
                    setSelectedTeam(firstTeam);
                    const analysisResult = await getTeamAnalysis(firstTeam.name, selectedMap);
                    setAnalysis(analysisResult.data);
                }
            } catch (error) {
                console.error("Failed to load defense data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    const handleTeamChange = async (team) => {
        setLoading(true);
        setSelectedTeam(team);
        try {
            const result = await getTeamAnalysis(team.name, selectedMap);
            setAnalysis(result.data);
        } catch (error) {
            console.error("Failed to load analysis for team", team.name);
        } finally {
            setLoading(false);
        }
    };

    const handleMapChange = async (map) => {
        setLoading(true);
        setSelectedMap(map);
        try {
            const result = await getTeamAnalysis(selectedTeam.name, map);
            setAnalysis(result.data);
        } catch (error) {
            console.error("Failed to load analysis for map", map);
        } finally {
            setLoading(false);
        }
    };

    const exportToPDF = async () => {
        if (!reportRef.current) return;
        setIsExporting(true);

        try {
            const canvas = await html2canvas(reportRef.current, {
                scale: 2,
                backgroundColor: '#0a0a0c',
                scrollX: 0,
                scrollY: -window.scrollY
            });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Scouting_Report_${selectedTeam.name}_${selectedMap}.pdf`);
        } catch (error) {
            console.error("Export failed", error);
        } finally {
            setIsExporting(false);
        }
    };

    const handleGenerateStrat = async () => {
        if (!selectedTeam) return;
        setIsGeneratingStrat(true);
        try {
            const result = await getCounterStrat(selectedTeam.name, selectedMap);
            setCurrentStrat(result.data);
        } catch (error) {
            console.error("Failed to generate anti-strat", error);
        } finally {
            setIsGeneratingStrat(false);
        }
    };

    if (loading && !selectedTeam) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-8 px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-8 h-8 text-cyan-500" />
                        <h1 className="text-4xl font-black text-white tracking-tight">
                            DEFENCE <span className="text-cyan-500">OPERATIONS</span>
                        </h1>
                    </div>
                    <p className="text-slate-400 text-lg">
                        Anti-execute protocols and defensive vulnerability analysis
                    </p>
                </div>

                {/* Filters Row */}
                <div className="flex flex-wrap gap-4 items-end">
                    {/* Team Selector */}
                    <div className="relative group">
                        <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1.5 ml-1">Target Opponent</label>
                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-1 pr-4 hover:border-cyan-500/50 transition-all cursor-pointer">
                            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
                                <Target className="w-6 h-6 text-cyan-400" />
                            </div>
                            <select
                                value={selectedTeam?.id || ''}
                                onChange={(e) => {
                                    const team = teams.find(t => t.id === e.target.value);
                                    handleTeamChange(team);
                                }}
                                className="bg-transparent text-white font-bold py-2 focus:outline-none appearance-none cursor-pointer min-w-[160px]"
                            >
                                {teams.map(team => (
                                    <option key={team.id} value={team.id} className="bg-slate-900">{team.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                        </div>
                    </div>

                    {/* Map Selector */}
                    <div className="relative group">
                        <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1.5 ml-1">Tactical Map</label>
                        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-1 pr-4 hover:border-violet-500/50 transition-all cursor-pointer">
                            <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center border border-violet-500/30">
                                <MapIcon className="w-6 h-6 text-violet-400" />
                            </div>
                            <select
                                value={selectedMap}
                                onChange={(e) => handleMapChange(e.target.value)}
                                className="bg-transparent text-white font-bold py-2 focus:outline-none appearance-none cursor-pointer min-w-[140px]"
                            >
                                {maps.map(map => (
                                    <option key={map} value={map} className="bg-slate-900">{map === 'all' ? 'All Maps' : map}</option>
                                ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                        </div>
                    </div>

                    {/* Export Button */}
                    <button
                        onClick={exportToPDF}
                        disabled={isExporting}
                        className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-black hover:bg-white/10 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:transform-none"
                    >
                        {isExporting ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <Download size={18} />
                        )}
                        EXPORT REPORT
                    </button>

                    {/* Generate Anti-Strat Button */}
                    <button
                        onClick={handleGenerateStrat}
                        disabled={isGeneratingStrat}
                        className="flex items-center gap-2 px-6 py-3 bg-cyan-600 border border-cyan-400/30 rounded-xl text-white font-black hover:bg-cyan-500 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-50 disabled:transform-none shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
                    >
                        {isGeneratingStrat ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <Sparkles size={18} className="animate-pulse" />
                        )}
                        AI ANTI-STRAT
                    </button>
                </div>
            </div>

            <div ref={reportRef}>
                {loading ? (
                    <div className="flex items-center justify-center h-[400px]">
                        <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1">

                        {/* LEFT COLUMN: VULNERABILITIES */}
                        <div className="lg:col-span-8 space-y-6">

                            {/* Visualization Layer */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Visual Heatmap */}
                                <div className="glass-card p-4 flex flex-col">
                                    <div className="flex items-center gap-2 mb-4 px-2">
                                        <div className="w-1.5 h-6 bg-rose-500 rounded-full"></div>
                                        <h3 className="text-xs font-black uppercase tracking-widest text-white">Spatial Vulnerability</h3>
                                    </div>
                                    <div className="flex-1 min-h-[400px]">
                                        <Heatmap
                                            zones={analysis?.hotZones || []}
                                            mapName={selectedMap === 'all' ? 'Multi-Map Aggregate' : selectedMap}
                                        />
                                    </div>
                                </div>

                                {/* Site Distribution Bars (Compact) */}
                                <div className="glass-card p-6">
                                    <div className="flex items-center gap-2 mb-6">
                                        <div className="w-1.5 h-6 bg-cyan-500 rounded-full"></div>
                                        <h3 className="text-xs font-black uppercase tracking-widest text-white">Site Distribution</h3>
                                    </div>
                                    <div className="space-y-4">
                                        {Object.entries(analysis?.sitePreferences?.data || { A: 45, B: 35, C: 20 }).map(([site, percentage]) => (
                                            <div key={site} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
                                                <div className="flex items-center justify-between mb-3">
                                                    <span className="text-xl font-black text-white">{site} SITE</span>
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${percentage > 40 ? 'bg-red-500/20 border-red-500/40 text-red-400' : 'bg-green-500/20 border-green-500/40 text-green-400'}`}>
                                                        {percentage > 40 ? 'UNSTABLE' : 'STABLE'}
                                                    </span>
                                                </div>
                                                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full ${percentage > 40 ? 'bg-rose-500' : 'bg-cyan-500'}`}
                                                        style={{ width: `${percentage}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-8 p-4 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                                        <p className="text-[11px] text-slate-400 leading-relaxed italic">
                                            "{analysis?.sitePreferences?.insight || 'Site preference trends are within normal operational parameters.'}"
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tactical Counter Measures */}
                            <div className="glass-card">
                                <div className="p-4 border-b border-white/10 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-yellow-400" />
                                        <h3 className="text-sm font-black uppercase tracking-widest text-white">Active Counter protocols</h3>
                                    </div>
                                    <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded border border-green-500/10 animate-glow-pulse">LIVE DATA</span>
                                </div>
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {[
                                            {
                                                title: "Anti-Entry Protocol",
                                                desc: "Selected team relies on heavy flash-executes. Deployment of smoke buffers on main choke points is required at 1:25 mark.",
                                                priority: "CRITICAL",
                                                icon: <Crosshair className="text-red-400" />
                                            },
                                            {
                                                title: "Default Mitigation",
                                                desc: "Their defaults are slow and spread. Vulnerable to solo aggressive pushes in 'mid' to disrupt their timing.",
                                                priority: "HIGH",
                                                icon: <Activity className="text-orange-400" />
                                            },
                                            {
                                                title: "Utility Drain Strategy",
                                                desc: "Bait out their 'Star' player's utility early. They tend to dump all defensive utility upon first contact.",
                                                priority: "MEDIUM",
                                                icon: <Flame className="text-blue-400" />
                                            }
                                        ].map((protocol, i) => (
                                            <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all border-l-2 border-l-cyan-500/50">
                                                <div className="mt-1 w-10 h-10 rounded-lg bg-black/40 flex items-center justify-center border border-white/10">
                                                    {protocol.icon}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="font-black text-white uppercase text-sm">{protocol.title}</h4>
                                                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-slate-400">{protocol.priority}</span>
                                                    </div>
                                                    <p className="text-sm text-slate-400 leading-relaxed">{protocol.desc}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: ANALYTICS */}
                        <div className="lg:col-span-4 space-y-6">

                            {/* Rotation Timing */}
                            <div className="glass-card p-6">
                                <div className="flex items-center gap-2 mb-6 text-violet-400">
                                    <Clock className="w-5 h-5" />
                                    <h3 className="text-xs font-black uppercase tracking-widest text-white">Rotation Telemetry</h3>
                                </div>

                                <div className="relative h-40 flex items-end justify-between gap-2 mb-6">
                                    {[35, 65, 85, 45, 95, 75, 55].map((val, i) => (
                                        <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                            <div
                                                className="w-full bg-gradient-to-t from-violet-500/20 to-violet-500/80 rounded-t-sm transition-all duration-1000"
                                                style={{ height: `${val}%` }}
                                            ></div>
                                            <span className="text-[9px] font-bold text-slate-600">R{i + 1}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-4 rounded-lg bg-violet-500/5 border border-violet-500/10">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <AlertCircle className="w-4 h-4 text-violet-400" />
                                            <span className="text-[10px] font-black uppercase text-violet-300">Fast Rotation Detected</span>
                                        </div>
                                        {analysis?.aggressionMetrics?.trend && (
                                            <div className={`flex items-center gap-1 text-[10px] font-bold ${analysis.aggressionMetrics.trend === 'up' ? 'text-rose-500' : 'text-green-500'}`}>
                                                {analysis.aggressionMetrics.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                                {analysis.aggressionMetrics.trend === 'up' ? 'INCREASING' : 'STABILIZED'}
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-[11px] text-slate-400 leading-relaxed">
                                        Opponent rotates an average of <span className="text-white font-bold">2.4s faster</span> than regional average. Use double-contact fakes to pull them out of position.
                                    </p>
                                </div>
                            </div>

                            {/* Defense Performance */}
                            <div className="glass-card p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">Defensive Performance</h3>
                                    {analysis?.pistolPerformance?.trend && (
                                        <div className={`flex items-center gap-1 text-[10px] font-bold ${analysis.pistolPerformance.trend === 'up' ? 'text-green-500' : 'text-rose-500'}`}>
                                            {analysis.pistolPerformance.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                            {analysis.pistolPerformance.trend === 'up' ? 'IMPROVING' : 'DECLINING'}
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                            <span className="text-slate-400">Site Retake Success</span>
                                            <span className="text-cyan-400">72%</span>
                                        </div>
                                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-cyan-500 w-[72%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                            <span className="text-slate-400">Pistol Round Defense</span>
                                            <span className="text-violet-400">{analysis?.pistolPerformance?.winPercentage || 65}%</span>
                                        </div>
                                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-violet-500" style={{ width: `${analysis?.pistolPerformance?.winPercentage || 65}%` }}></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                            <span className="text-slate-400">Eco-Round Hold</span>
                                            <span className="text-rose-400">42%</span>
                                        </div>
                                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-rose-500 w-[42%]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tactical Note */}
                            <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 relative overflow-hidden group">
                                <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Shield className="w-32 h-32" />
                                </div>
                                <div className="relative z-10">
                                    <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2">Tactical Summary</p>
                                    <p className="text-sm text-slate-200 italic leading-relaxed font-medium">
                                        "{analysis?.summary || 'Defensive structure is rigid but highly effective at denying mid-round map control. Primary weakness is late-round site swaps and decentralized retake coordination.'}"
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {/* AI ANTI-STRAT MODAL */}
            {currentStrat && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="w-full max-w-2xl bg-[#0a0a0c] border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        {/* Modal Header */}
                        <div className="relative p-8 bg-gradient-to-br from-cyan-900/40 via-transparent to-transparent">
                            <button
                                onClick={() => setCurrentStrat(null)}
                                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                            >
                                <X size={20} />
                            </button>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
                                    <BrainCircuit size={32} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">AI Tactical Briefing</h2>
                                    <p className="text-cyan-400/60 font-bold text-xs uppercase tracking-widest">Anti-Strat vs ${currentStrat.teamName} • ${currentStrat.mapName === 'all' ? 'All Maps' : currentStrat.mapName}</p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Content */}
                        <div className="p-8 pt-0 space-y-6">
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                                <ListChecks size={16} className="text-cyan-500" />
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">3-Step Execution Plan</span>
                            </div>

                            <div className="grid gap-4">
                                {[
                                    { step: 1, text: currentStrat.plan.step1, title: 'Early Intervention' },
                                    { step: 2, text: currentStrat.plan.step2, title: 'Utility Management' },
                                    { step: 3, text: currentStrat.plan.step3, title: 'Site Execution' }
                                ].map((item) => (
                                    <div key={item.step} className="group p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all flex gap-5">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-black text-xl">
                                            {item.step}
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-black text-cyan-500 uppercase tracking-widest mb-1">{item.title}</h4>
                                            <p className="text-slate-300 leading-relaxed font-medium">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10 flex items-start gap-3">
                                <AlertCircle size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
                                <p className="text-[11px] text-orange-200/60 italic leading-relaxed">
                                    This anti-strat is dynamically generated based on current match telemetry. Adjust on-the-fly if opponent adapts their default timings.
                                </p>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 bg-white/5 border-t border-white/10 flex justify-end">
                            <button
                                onClick={() => setCurrentStrat(null)}
                                className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white font-black rounded-xl transition-all"
                            >
                                DISMISS
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DefenceOps;
