import React from 'react';
import { ShieldCheck, Crosshair, AlertTriangle, User, Map } from 'lucide-react';

const ActionPlan = ({ insights }) => {
    if (!insights || insights.length === 0) return null;

    const getIcon = (type) => {
        switch (type) {
            case 'strategy': return <Map className="text-blue-400 w-4 h-4" />;
            case 'tendency': return <ShieldCheck className="text-green-400 w-4 h-4" />;
            case 'player': return <User className="text-purple-400 w-4 h-4" />;
            case 'counter-play': return <Crosshair className="text-red-400 w-4 h-4" />;
            default: return <AlertTriangle className="text-yellow-400 w-4 h-4" />;
        }
    };

    const getScoreColor = (score) => {
        if (score > 0.8) return 'text-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]';
        if (score > 0.6) return 'text-orange-400';
        return 'text-yellow-400';
    };

    return (
        <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="text-cyan-400" />
                    <h3 className="text-xl font-bold uppercase tracking-wider text-white">Action Plan</h3>
                </div>
                <span className="text-[10px] uppercase font-bold text-gray-500 bg-white/5 px-2 py-1 rounded border border-white/10 tracking-widest">
                    Ranked by Priority
                </span>
            </div>

            <div className="space-y-4">
                {insights.map((insight, index) => (
                    <div
                        key={index}
                        className="group relative flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
                    >
                        {/* Rank Badge */}
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-black/40 border border-white/20 flex items-center justify-center font-black text-xs text-cyan-400/70 group-hover:border-cyan-400 group-hover:text-cyan-400">
                            {index + 1}
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                            <div className="flex items-center gap-2 mb-1">
                                {getIcon(insight.type)}
                                <span className="text-[10px] uppercase font-bold text-gray-500 tracking-tighter">{insight.type}</span>
                            </div>
                            <p className="text-sm font-medium text-gray-100">{insight.text}</p>
                        </div>

                        {/* Priority Score */}
                        <div className="text-right">
                            <p className="text-[8px] uppercase font-bold text-gray-600 mb-0.5">Priority</p>
                            <p className={`text-lg font-black font-mono ${getScoreColor(insight.score)}`}>
                                {(insight.score * 100).toFixed(0)}
                            </p>
                        </div>

                        {/* Reveal hover glow */}
                        <div className="absolute inset-0 rounded-xl bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-center">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                    Updating every match • Next refresh in 34m
                </p>
            </div>
        </div>
    );
};

export default ActionPlan;
