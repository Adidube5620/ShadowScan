import React from 'react';
import { Construction } from 'lucide-react';

const PlaceholderPage = ({ title }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-12">
            <div className="bg-white/5 p-6 rounded-full border border-white/10">
                <Construction className="w-12 h-12 text-cyan-400 animate-pulse" />
            </div>
            <h1 className="text-3xl font-black uppercase tracking-wider text-white">{title}</h1>
            <p className="text-slate-400 max-w-md">
                This module is currently under active development. Access is restricted to authorized personnel only until deployment.
            </p>
            <div className="mt-8 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-yellow-500 text-xs font-mono uppercase tracking-widest">
                Status: Coming Soon
            </div>
        </div>
    );
};

export default PlaceholderPage;
