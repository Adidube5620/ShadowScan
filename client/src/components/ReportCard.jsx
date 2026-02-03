import React from 'react';
import { FileText, Cpu } from 'lucide-react';

const ReportCard = ({ report }) => {
    if (!report) return null;

    // Simple parsing for bullet points
    const lines = report.report.split('\n').filter(line => line.trim().length > 0);

    return (
        <div className="glass-card p-8 border-t-4 border-cyan-500 bg-slate-900/80">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <Cpu className="text-cyan-400 w-6 h-6 animate-pulse" />
                    <h3 className="text-2xl font-black text-white uppercase tracking-widest">AI Mission Briefing</h3>
                </div>
                <span className="text-xs font-mono text-cyan-500/50">GENERATED: {report.generatedAt ? new Date(report.generatedAt).toLocaleTimeString() : 'N/A'}</span>
            </div>

            <div className="space-y-4">
                {lines.map((line, idx) => {
                    if (line.startsWith('###')) {
                        return <p key={idx} className="text-lg font-bold text-cyan-400 mt-4 mb-2">{line.replace('###', '').trim()}</p>;
                    } else if (line.startsWith('*') || line.startsWith('-')) {
                        return (
                            <div key={idx} className="flex items-start gap-3 pl-2">
                                <span className="text-cyan-500 mt-1.5">•</span>
                                <p className="text-slate-300 leading-relaxed text-lg">{line.replace(/^[\*\-] /, '')}</p>
                            </div>
                        );
                    } else {
                        return <p key={idx} className="text-slate-400 italic">{line}</p>;
                    }
                })}
            </div>
        </div>
    );
};

export default ReportCard;
