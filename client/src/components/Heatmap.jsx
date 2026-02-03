import React from 'react';
import { Crosshair, AlertTriangle } from 'lucide-react';

const Heatmap = ({ zones = [], mapName = 'All Maps' }) => {
    return (
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/10 glass-card">
            {/* Map Background */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700"
                style={{ backgroundImage: `url('/tactical_map.png')` }}
            ></div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

            {/* UI Overlay */}
            <div className="absolute top-4 left-4 z-20">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-tighter text-white">Vulnerability Map: {mapName}</span>
                </div>
            </div>

            {/* Hot Zones */}
            <div className="absolute inset-0 z-10">
                {zones.map((zone, i) => (
                    <div
                        key={i}
                        className="absolute group/zone cursor-help"
                        style={{
                            left: `${zone.x}%`,
                            top: `${zone.y}%`,
                            transform: 'translate(-50%, -50%)'
                        }}
                    >
                        {/* Heat Radius */}
                        <div
                            className="absolute inset-0 rounded-full bg-rose-500/30 blur-xl animate-pulse"
                            style={{
                                width: `${zone.intensity * 120}px`,
                                height: `${zone.intensity * 120}px`,
                                margin: `-${(zone.intensity * 60)}px`
                            }}
                        ></div>

                        {/* Point Marker */}
                        <div className="relative w-6 h-6 flex items-center justify-center">
                            <div className="absolute w-full h-full rounded-full border border-rose-500/50 scale-150 animate-ping"></div>
                            <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></div>
                        </div>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover/zone:opacity-100 transition-all pointer-events-none whitespace-nowrap">
                            <div className="bg-slate-900 border border-white/10 px-3 py-2 rounded-lg shadow-2xl backdrop-blur-xl">
                                <div className="flex items-center gap-2 mb-1">
                                    <AlertTriangle className="w-3 h-3 text-rose-500" />
                                    <span className="text-[10px] font-black text-white uppercase">{zone.label}</span>
                                </div>
                                <div className="text-[9px] text-slate-400">Threat Level: <span className="text-rose-400 font-bold">{Math.round(zone.intensity * 100)}%</span></div>
                            </div>
                            <div className="w-2 h-2 bg-slate-900 border-r border-b border-white/10 rotate-45 mx-auto -mt-1"></div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
                <div className="flex items-center gap-2 px-2 py-1 bg-black/40 rounded border border-white/5">
                    <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                    <span className="text-[8px] text-slate-300 font-bold uppercase tracking-tighter">High Exposure</span>
                </div>
            </div>
        </div>
    );
};

export default Heatmap;
