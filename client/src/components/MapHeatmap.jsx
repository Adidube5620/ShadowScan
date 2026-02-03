import React from 'react';

const MapHeatmap = ({ mapName = "Ascent" }) => {
    // Simplified SVG map representation for Ascent
    // In a production app, we would use an actual map image as a background
    return (
        <div className="glass-card p-6 h-full flex flex-col">
            <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-4">Tactical Heatmap</h3>
            <div className="flex-1 relative w-full h-full bg-[#1a1a20] rounded-lg overflow-hidden border border-white/10">
                {/* SVG Map Layer */}
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
                    <rect x="0" y="0" width="100" height="100" fill="#0f172a" />
                    {/* Mid */}
                    <path d="M40 30 L60 30 L60 70 L40 70 Z" fill="none" stroke="#64748b" strokeWidth="0.5" />
                    {/* Site A */}
                    <rect x="65" y="10" width="25" height="40" fill="none" stroke="#64748b" strokeWidth="0.5" />
                    <text x="77" y="30" fill="#64748b" fontSize="4" textAnchor="middle">Site A</text>
                    {/* Site B */}
                    <rect x="10" y="50" width="25" height="40" fill="none" stroke="#64748b" strokeWidth="0.5" />
                    <text x="22" y="70" fill="#64748b" fontSize="4" textAnchor="middle">Site B</text>
                    {/* Connecting corridors */}
                    <path d="M35 50 L10 50" stroke="#64748b" strokeWidth="0.5" />
                    <path d="M65 30 L90 30" stroke="#64748b" strokeWidth="0.5" />
                </svg>

                {/* Heatmap Overlay Layer - Mock Data Points */}
                <div className="absolute inset-0">
                    {/* Heavy A Presence */}
                    <div className="absolute top-[20%] right-[25%] w-16 h-16 bg-red-500/20 rounded-full blur-xl"></div>
                    <div className="absolute top-[25%] right-[20%] w-8 h-8 bg-red-500/40 rounded-full blur-md"></div>

                    {/* Mid Control */}
                    <div className="absolute top-[45%] left-[45%] w-12 h-12 bg-yellow-500/20 rounded-full blur-lg"></div>

                    {/* B Anchor */}
                    <div className="absolute bottom-[30%] left-[20%] w-10 h-10 bg-blue-500/20 rounded-full blur-lg"></div>
                </div>

                <div className="absolute bottom-2 right-2 text-[10px] text-gray-500 font-mono">
                    MAP: {mapName.toUpperCase()}
                </div>
            </div>

            <div className="flex items-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-gray-400">High Activity</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                    <span className="text-gray-400">Moderate</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                    <span className="text-gray-400">Anchor/Passive</span>
                </div>
            </div>
        </div>
    );
};

export default MapHeatmap;
