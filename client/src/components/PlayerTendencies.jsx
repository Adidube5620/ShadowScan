import React from 'react';
import { User, AlertTriangle, Crosshair, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const PlayerTendencies = ({ teamName }) => {
    // Dummy data for demonstration
    // In a real app, this would be fetched from the analysis service
    const players = [
        { name: "Player 1", role: "Duelist", agent: "Jett", kd: 1.24, tendency: "Aggressive A Short peek", risk: "High" },
        { name: "Player 2", role: "Initiator", agent: "Sova", kd: 0.98, tendency: "Systematic B reveals", risk: "Medium" },
        { name: "Player 3", role: "Controller", agent: "Omen", kd: 0.92, tendency: "Late lurk Mid", risk: "Low" },
        { name: "Player 4", role: "Sentinel", agent: "Killjoy", kd: 1.05, tendency: "Anchors B, weak rotation", risk: "Medium" },
        { name: "Player 5", role: "Flex", agent: "Skye", kd: 1.10, tendency: "Flash-peek support A", risk: "High" },
    ];

    const getRoleIcon = (role) => {
        switch (role) {
            case 'Duelist': return <Crosshair size={14} className="text-red-400" />;
            case 'Sentinel': return <Shield size={14} className="text-cyan-400" />;
            default: return <User size={14} className="text-gray-400" />;
        }
    };

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'High': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'Medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'Low': return 'text-green-500 bg-green-500/10 border-green-500/20';
            default: return 'text-gray-500';
        }
    };

    return (
        <div className="glass-card p-6 h-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <User className="text-cyan-400" />
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white">Player Tendencies</h3>
                </div>
                <span className="text-[10px] uppercase font-bold text-gray-500 bg-white/5 px-2 py-1 rounded">
                    {teamName || "Opponent"} Roster
                </span>
            </div>

            {/* Aggression Analysis Chart */}
            <div className="h-64 w-full mb-6 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={players}
                        layout="vertical"
                        margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                    >
                        <XAxis type="number" domain={[0, 2]} hide />
                        <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={11} width={60} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#121216', border: '1px solid #1f1f27' }}
                            cursor={{ fill: 'transparent' }}
                        />
                        <Bar dataKey="kd" name="K/D Ratio" fill="#06b6d4" barSize={10} radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
                <div className="absolute top-0 right-0 text-[10px] text-gray-500 uppercase font-bold">Performance Impact (K/D)</div>
            </div>

            <div className="space-y-3">
                {players.map((player, idx) => (
                    <div key={idx} className="group p-3 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all">
                        <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-white text-sm">{player.name}</span>
                                <span className="text-xs text-gray-500 font-mono">({player.agent})</span>
                            </div>
                            <span className={`text-[10px] px-2 py-0.5 rounded border uppercase font-bold ${getRiskColor(player.risk)}`}>
                                {player.risk} Threat
                            </span>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-gray-400 mb-2">
                            <div className="flex items-center gap-1">
                                {getRoleIcon(player.role)}
                                <span>{player.role}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="font-bold text-gray-300">K/D:</span>
                                <span className={player.kd >= 1.0 ? 'text-green-400' : 'text-red-400'}>{player.kd}</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-2 mt-2 pt-2 border-t border-white/5">
                            <AlertTriangle size={12} className="text-yellow-500 mt-0.5 shrink-0" />
                            <p className="text-xs text-gray-300 italic leading-tight">"{player.tendency}"</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlayerTendencies;
