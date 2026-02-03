import React from 'react';
import { Target, TrendingUp, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const TacticalProfile = ({ analysis }) => {
    if (!analysis) return null;

    const { sitePreferences, pistolPerformance, aggressionMetrics } = analysis;

    return (
        <div className="glass-card p-6 h-full">
            <div className="flex items-center gap-2 mb-6">
                <Target className="text-cyan-400" />
                <h3 className="text-xl font-bold uppercase tracking-wider text-white">Tactical Profile</h3>
            </div>

            <div className="space-y-6">
                {/* Site Preferences */}
                <div style={{ width: '100%', height: 200 }}>
                    <div className="flex justify-between mb-2 text-sm text-gray-400 uppercase tracking-tighter">
                        <span>Site Preferences</span>
                        <span className="text-cyan-400 font-mono">{sitePreferences.confidence * 100}% Confidence</span>
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={Object.entries(sitePreferences.data).map(([site, pct]) => ({ site, pct }))}>
                            <XAxis dataKey="site" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#121216', border: '1px solid #1f1f27' }}
                                cursor={{ fill: 'transparent' }}
                            />
                            <Bar dataKey="pct" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                    <p className="mt-[-20px] text-xs italic text-gray-500 text-center">"{sitePreferences.insight}"</p>
                </div>

                {/* Pistol Win Rate */}
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3">
                        <TrendingUp className="text-green-400 w-5 h-5" />
                        <div>
                            <p className="text-xs text-gray-500 uppercase">Pistol Win Rate</p>
                            <p className="text-sm font-semibold text-white">Rounds 1 & 13</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-black text-green-400 font-mono">{pistolPerformance.winPercentage}%</p>
                    </div>
                </div>

                {/* Aggression Score */}
                <div className="p-4 bg-gradient-to-r from-cyan-900/20 to-transparent rounded-xl border-l-4 border-cyan-500">
                    <div className="flex items-center gap-2 mb-2">
                        <Zap className="text-cyan-400 w-4 h-4 fill-cyan-400" />
                        <span className="text-xs font-bold uppercase text-cyan-400 tracking-widest">{aggressionMetrics.label}</span>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed">
                        Exhibits <span className="text-white font-bold">{aggressionMetrics.style}</span> patterns with a
                        <span className="text-white font-bold"> {aggressionMetrics.firstBloodRatio}</span> first blood ratio.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TacticalProfile;
